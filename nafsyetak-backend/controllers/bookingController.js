const Booking = require('../models/Booking');
const Service = require('../models/Service');
const ClinicSettings = require('../models/ClinicSettings');

// @desc    Get available time slots for a date and service
// @route   GET /api/bookings/available-slots?date=YYYY-MM-DD&serviceId=xxx
// @access  Public
exports.getAvailableSlots = async (req, res, next) => {
    try {
        const { date, serviceId } = req.query;

        if (!date) {
            return res.status(400).json({
                success: false,
                message: 'Date is required'
            });
        }

        const bookingDate = new Date(date);
        const dayName = bookingDate.toLocaleDateString('en-US', { weekday: 'long' });

        // Get clinic settings
        const settings = await ClinicSettings.getSettings();
        const daySchedule = settings.workingHours.find(h => h.day === dayName);

        if (!daySchedule || !daySchedule.isOpen) {
            return res.json({
                success: true,
                availableSlots: [],
                message: 'Clinic is closed on this day'
            });
        }

        // Generate time slots
        const slots = generateTimeSlots(
            daySchedule.startTime,
            daySchedule.endTime,
            settings.slotDuration
        );

        // Get booked slots for this date
        const bookedSlots = await Booking.find({
            date: {
                $gte: new Date(bookingDate.setHours(0, 0, 0, 0)),
                $lt: new Date(bookingDate.setHours(23, 59, 59, 999))
            },
            status: { $ne: 'cancelled' }
        }).select('timeSlot');

        const bookedTimes = bookedSlots.map(b => b.timeSlot);
        const availableSlots = slots.filter(slot => !bookedTimes.includes(slot));

        res.json({
            success: true,
            availableSlots,
            bookedSlots: bookedTimes
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Private
exports.createBooking = async (req, res, next) => {
    try {
        const { serviceId, date, timeSlot, notes } = req.body;

        if (!serviceId || !date || !timeSlot) {
            return res.status(400).json({
                success: false,
                message: 'Service, date, and time slot are required'
            });
        }

        // Verify service exists
        const service = await Service.findById(serviceId);
        if (!service) {
            return res.status(404).json({
                success: false,
                message: 'Service not found'
            });
        }

        // Prevent booking in the past
        const bookingDate = new Date(date);
        if (bookingDate < new Date()) {
            return res.status(400).json({
                success: false,
                message: 'Cannot book appointments in the past'
            });
        }

        // Create booking with atomic check for double-booking
        // The unique compound index on (date, timeSlot) prevents duplicates
        try {
            const booking = await Booking.create({
                user: req.user._id,
                service: serviceId,
                date: bookingDate,
                timeSlot,
                notes,
                status: 'pending'
            });

            await booking.populate('service', 'name duration price');

            res.status(201).json({
                success: true,
                message: 'Booking created successfully',
                booking
            });
        } catch (error) {
            if (error.code === 11000) {
                return res.status(409).json({
                    success: false,
                    message: 'This time slot is already booked'
                });
            }
            throw error;
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Get current user's bookings
// @route   GET /api/bookings/mine
// @access  Private
exports.getMyBookings = async (req, res, next) => {
    try {
        const { status } = req.query;
        const filter = { user: req.user._id };

        if (status) {
            filter.status = status;
        }

        const bookings = await Booking.find(filter)
            .populate('service', 'name duration price')
            .sort({ date: -1, timeSlot: -1 });

        res.json({
            success: true,
            count: bookings.length,
            bookings
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Cancel booking
// @route   PATCH /api/bookings/:id/cancel
// @access  Private
exports.cancelBooking = async (req, res, next) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        // Check ownership (user can only cancel their own bookings unless admin)
        if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to cancel this booking'
            });
        }

        if (booking.status === 'cancelled') {
            return res.status(400).json({
                success: false,
                message: 'Booking is already cancelled'
            });
        }

        booking.status = 'cancelled';
        booking.cancelledAt = new Date();
        await booking.save();

        res.json({
            success: true,
            message: 'Booking cancelled successfully',
            booking
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all bookings (Admin)
// @route   GET /api/bookings
// @access  Private/Admin
exports.getAllBookings = async (req, res, next) => {
    try {
        const { status, date, serviceId, userId } = req.query;
        const filter = {};

        if (status) filter.status = status;
        if (serviceId) filter.service = serviceId;
        if (userId) filter.user = userId;

        if (date) {
            const queryDate = new Date(date);
            filter.date = {
                $gte: new Date(queryDate.setHours(0, 0, 0, 0)),
                $lt: new Date(queryDate.setHours(23, 59, 59, 999))
            };
        }

        const bookings = await Booking.find(filter)
            .populate('user', 'name email phone')
            .populate('service', 'name duration price')
            .sort({ date: -1, timeSlot: -1 });

        res.json({
            success: true,
            count: bookings.length,
            bookings
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update booking status (Admin)
// @route   PATCH /api/bookings/:id
// @access  Private/Admin
exports.updateBookingStatus = async (req, res, next) => {
    try {
        const { status } = req.body;

        const allowedStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];
        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status'
            });
        }

        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { status, ...(status === 'cancelled' && { cancelledAt: new Date() }) },
            { new: true, runValidators: true }
        ).populate('user', 'name email').populate('service', 'name');

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        res.json({
            success: true,
            message: 'Booking updated successfully',
            booking
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Manually create booking (Admin)
// @route   POST /api/bookings/admin
// @access  Private/Admin
exports.adminCreateBooking = async (req, res, next) => {
    try {
        const { userId, serviceId, date, timeSlot, notes, status } = req.body;

        if (!userId || !serviceId || !date || !timeSlot) {
            return res.status(400).json({
                success: false,
                message: 'User, service, date, and time slot are required'
            });
        }

        try {
            const booking = await Booking.create({
                user: userId,
                service: serviceId,
                date: new Date(date),
                timeSlot,
                notes,
                status: status || 'confirmed'
            });

            await booking.populate(['user', 'service']);

            res.status(201).json({
                success: true,
                message: 'Booking created successfully',
                booking
            });
        } catch (error) {
            if (error.code === 11000) {
                return res.status(409).json({
                    success: false,
                    message: 'This time slot is already booked'
                });
            }
            throw error;
        }
    } catch (error) {
        next(error);
    }
};

// Helper function to generate time slots
function generateTimeSlots(startTime, endTime, duration) {
    const slots = [];
    const [startHour, startMin] = startTime.split(':').map(Number);
    const [endHour, endMin] = endTime.split(':').map(Number);

    let currentMinutes = startHour * 60 + startMin;
    const endMinutes = endHour * 60 + endMin;

    while (currentMinutes + duration <= endMinutes) {
        const hours = Math.floor(currentMinutes / 60);
        const minutes = currentMinutes % 60;
        slots.push(`${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`);
        currentMinutes += duration;
    }

    return slots;
}

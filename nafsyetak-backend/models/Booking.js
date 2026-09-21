const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    service: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',
        required: true
    },
    date: {
        type: Date,
        required: [true, 'Booking date is required']
    },
    timeSlot: {
        type: String,
        required: [true, 'Time slot is required'],
        // Format: "HH:MM" (e.g., "09:00", "10:00")
    },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'cancelled', 'completed'],
        default: 'pending'
    },
    notes: {
        type: String,
        default: ''
    },
    cancelledAt: {
        type: Date
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Compound index to ensure unique bookings for date + timeSlot
// This prevents double-booking
bookingSchema.index({ date: 1, timeSlot: 1 }, {
    unique: true,
    partialFilterExpression: { status: { $ne: 'cancelled' } }
});

// Index for efficient queries
bookingSchema.index({ user: 1, date: -1 });
bookingSchema.index({ service: 1, date: 1 });
bookingSchema.index({ status: 1 });

module.exports = mongoose.model('Booking', bookingSchema);

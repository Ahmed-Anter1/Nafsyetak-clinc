const User = require('../models/User');
const Booking = require('../models/Booking');
const Article = require('../models/Article');
const Service = require('../models/Service');
const ContactMessage = require('../models/ContactMessage');
const AIQuestion = require('../models/AIQuestion');
const ClinicSettings = require('../models/ClinicSettings');
const { saveImage, deleteImageByUrl } = require('../utils/mediaStorage');

// @desc    Get dashboard statistics (Admin)
// @route   GET /api/admin/dashboard
// @access  Private/Admin
exports.getDashboardStats = async (req, res, next) => {
    try {
        // Get counts
        const [
            totalUsers,
            totalAdmins,
            totalBookings,
            totalServices,
            totalArticles,
            totalMessages,
            totalAIQuestions
        ] = await Promise.all([
            User.countDocuments({ role: 'user' }),
            User.countDocuments({ role: 'admin' }),
            Booking.countDocuments(),
            Service.countDocuments(),
            Article.countDocuments({ published: true }),
            ContactMessage.countDocuments(),
            AIQuestion.countDocuments()
        ]);

        // Get recent bookings
        const recentBookings = await Booking.find()
            .populate('user', 'name email')
            .populate('service', 'name')
            .sort({ createdAt: -1 })
            .limit(5);

        res.json({
            success: true,
            stats: {
                totalUsers,
                totalAdmins,
                totalBookings,
                totalServices,
                totalArticles,
                totalMessages,
                totalAIQuestions
            },
            recentBookings,
            recentMessages: await ContactMessage.find().sort({ createdAt: -1 }).limit(5)
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all users (Admin)
// @route   GET /api/admin/users
// @access  Private/Admin
exports.getAllUsers = async (req, res, next) => {
    try {
        const { search, isActive, role, page = 1, limit = 20 } = req.query;
        const filter = {};

        if (role && role !== 'all') {
            filter.role = role;
        }

        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } }
            ];
        }

        if (isActive !== undefined) {
            filter.isActive = isActive === 'true';
        }

        const skip = (parseInt(page) - 1) * parseInt(limit);
        const users = await User.find(filter)
            .sort({ createdAt: -1 })
            .limit(parseInt(limit))
            .skip(skip);

        const total = await User.countDocuments(filter);

        res.json({
            success: true,
            count: users.length,
            total,
            page: parseInt(page),
            pages: Math.ceil(total / parseInt(limit)),
            users
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update user (Admin)
// @route   PATCH /api/admin/users/:id
// @access  Private/Admin
exports.updateUser = async (req, res, next) => {
    try {
        const { name, email, role, isActive, password } = req.body;
        const updateData = {};
        if (name) updateData.name = name;
        if (email) updateData.email = email;
        if (role) updateData.role = role;
        if (isActive !== undefined) updateData.isActive = isActive;
        if (password) updateData.password = password;

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        Object.assign(user, updateData);
        await user.save();

        res.json({
            success: true,
            message: 'User updated successfully',
            user
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create new admin (Admin)
// @route   POST /api/admin/users
// @access  Private/Admin
exports.createAdmin = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body;

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ success: false, message: 'User already exists' });
        }

        const user = await User.create({
            name,
            email,
            password,
            role: role || 'admin'
        });

        res.status(201).json({
            success: true,
            user
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Upload doctor photo (Admin)
// @route   POST /api/admin/upload-doctor-photo
// @access  Private/Admin
exports.uploadDoctorPhoto = async (req, res, next) => {
    let newImageUrl = '';
    try {
        if (!req.files || !req.files.image) {
            return res.status(400).json({ success: false, message: 'Please upload a photo' });
        }

        const file = req.files.image;
        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        if (!allowedTypes.includes(file.mimetype)) {
            return res.status(400).json({ success: false, message: 'Only JPG, PNG, GIF, and WebP images are allowed' });
        }
        const maxFileSize = parseInt(process.env.MAX_FILE_SIZE) || 5242880;
        if (file.size > maxFileSize) {
            return res.status(400).json({ success: false, message: 'Image is too large' });
        }

        newImageUrl = await saveImage({
            buffer: file.data,
            mimetype: file.mimetype,
            originalname: file.name
        }, 'doctor');

        const settings = await ClinicSettings.getSettings();
        const previousImageUrl = settings.doctorImage;
        settings.doctorImage = newImageUrl;
        await settings.save();
        await deleteImageByUrl(previousImageUrl).catch(() => {});

        return res.json({
            success: true,
            imageUrl: newImageUrl
        });
    } catch (error) {
        if (newImageUrl) {
            await deleteImageByUrl(newImageUrl).catch(() => {});
        }
        next(error);
    }
};

// @desc    Delete user (Admin)
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
exports.deleteUser = async (req, res, next) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Also delete user's bookings
        await Booking.deleteMany({ user: req.params.id });

        res.json({
            success: true,
            message: 'User deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get clinic settings (Admin)
// @route   GET /api/admin/settings
// @access  Private/Admin
exports.getSettings = async (req, res, next) => {
    try {
        const settings = await ClinicSettings.getSettings();

        res.json({
            success: true,
            settings
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update clinic settings (Admin)
// @route   PATCH /api/admin/settings
// @access  Private/Admin
exports.updateSettings = async (req, res, next) => {
    try {
        const settings = await ClinicSettings.findOne();

        if (!settings) {
            return res.status(404).json({
                success: false,
                message: 'Settings not found'
            });
        }

        const allowedUpdates = ['name', 'description', 'mission', 'workingHours', 'slotDuration', 'contactInfo', 'socialMedia'];
        allowedUpdates.forEach(field => {
            if (req.body[field] !== undefined) {
                settings[field] = req.body[field];
            }
        });

        settings.updatedAt = new Date();
        await settings.save();

        res.json({
            success: true,
            message: 'Settings updated successfully',
            settings
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Change admin password (Admin)
// @route   PATCH /api/admin/password
// @access  Private/Admin
exports.changeAdminPassword = async (req, res, next) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: 'Please provide current and new password'
            });
        }

        const admin = await User.findById(req.user._id).select('+password');

        const isMatch = await admin.comparePassword(currentPassword);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Current password is incorrect'
            });
        }

        admin.password = newPassword;
        await admin.save();

        res.json({
            success: true,
            message: 'Password changed successfully'
        });
    } catch (error) {
        next(error);
    }
};

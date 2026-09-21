const ContactMessage = require('../models/ContactMessage');

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
exports.submitContact = async (req, res, next) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        const contactMessage = await ContactMessage.create({
            name,
            email,
            subject,
            message
        });

        res.status(201).json({
            success: true,
            message: 'Your message has been sent successfully. We will get back to you soon.',
            contactMessage: {
                id: contactMessage._id,
                createdAt: contactMessage.createdAt
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all contact messages (Admin)
// @route   GET /api/contact
// @access  Private/Admin
exports.getAllMessages = async (req, res, next) => {
    try {
        const { isRead, page = 1, limit = 20 } = req.query;
        const filter = {};

        if (isRead !== undefined) {
            filter.isRead = isRead === 'true';
        }

        const skip = (parseInt(page) - 1) * parseInt(limit);
        const messages = await ContactMessage.find(filter)
            .sort({ createdAt: -1 })
            .limit(parseInt(limit))
            .skip(skip);

        const total = await ContactMessage.countDocuments(filter);

        res.json({
            success: true,
            count: messages.length,
            total,
            page: parseInt(page),
            pages: Math.ceil(total / parseInt(limit)),
            messages
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update contact message (mark as read / add reply) (Admin)
// @route   PATCH /api/contact/:id
// @access  Private/Admin
exports.updateMessage = async (req, res, next) => {
    try {
        const { isRead, adminReply } = req.body;

        const updateData = {};
        if (isRead !== undefined) updateData.isRead = isRead;
        if (adminReply) {
            updateData.adminReply = adminReply;
            updateData.repliedAt = new Date();
        }

        const message = await ContactMessage.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!message) {
            return res.status(404).json({
                success: false,
                message: 'Message not found'
            });
        }

        res.json({
            success: true,
            message: 'Message updated successfully',
            contactMessage: message
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete contact message (Admin)
// @route   DELETE /api/contact/:id
// @access  Private/Admin
exports.deleteMessage = async (req, res, next) => {
    try {
        const message = await ContactMessage.findByIdAndDelete(req.params.id);

        if (!message) {
            return res.status(404).json({
                success: false,
                message: 'Message not found'
            });
        }

        res.json({
            success: true,
            message: 'Message deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

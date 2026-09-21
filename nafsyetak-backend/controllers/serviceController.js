const Service = require('../models/Service');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Configure multer for image uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadPath = './uploads/services';
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
        }
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        // Normalize extension based on mimetype to avoid .jfif, .jpe, etc.
        const mimeToExt = {
            'image/jpeg': '.jpg',
            'image/png': '.png',
            'image/gif': '.gif',
            'image/webp': '.webp',
        };
        const ext = mimeToExt[file.mimetype] || path.extname(file.originalname).toLowerCase() || '.jpg';
        cb(null, `service-${uniqueSuffix}${ext}`);
    }
});

const fileFilter = (req, file, cb) => {
    // Accept any image type by checking mimetype prefix
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Only image files are allowed'));
    }
};

exports.upload = multer({
    storage,
    limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5242880 }, // 5MB
    fileFilter
});


// @desc    Get all active services
// @route   GET /api/services
// @access  Public
exports.getServices = async (req, res, next) => {
    try {
        const { category } = req.query;
        const filter = { isActive: true };

        if (category) {
            filter.category = category;
        }

        const services = await Service.find(filter).sort({ createdAt: -1 });

        res.json({
            success: true,
            count: services.length,
            services
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get service by ID
// @route   GET /api/services/:id
// @access  Public
exports.getServiceById = async (req, res, next) => {
    try {
        const service = await Service.findById(req.params.id);

        if (!service) {
            return res.status(404).json({
                success: false,
                message: 'Service not found'
            });
        }

        res.json({
            success: true,
            service
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create new service
// @route   POST /api/services
// @access  Private/Admin
exports.createService = async (req, res, next) => {
    try {
        const { name, description, duration, price, category, targetAudience } = req.body;

        const serviceData = {
            name,
            description,
            duration: parseInt(duration) || 60,
            price: parseFloat(price) || 0,
            category,
            targetAudience
        };

        if (req.file) {
            serviceData.image = `/uploads/services/${req.file.filename}`;
        }

        const service = await Service.create(serviceData);

        res.status(201).json({
            success: true,
            message: 'Service created successfully',
            service
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update service
// @route   PATCH /api/services/:id
// @access  Private/Admin
exports.updateService = async (req, res, next) => {
    try {
        const { name, description, duration, price, category, targetAudience, isActive } = req.body;

        const updateData = {
            name,
            description,
            duration,
            price,
            category,
            targetAudience,
            isActive
        };

        if (req.file) {
            updateData.image = `/uploads/services/${req.file.filename}`;
        }

        const service = await Service.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!service) {
            return res.status(404).json({
                success: false,
                message: 'Service not found'
            });
        }

        res.json({
            success: true,
            message: 'Service updated successfully',
            service
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete service
// @route   DELETE /api/services/:id
// @access  Private/Admin
exports.deleteService = async (req, res, next) => {
    try {
        const service = await Service.findByIdAndDelete(req.params.id);

        if (!service) {
            return res.status(404).json({
                success: false,
                message: 'Service not found'
            });
        }

        res.json({
            success: true,
            message: 'Service deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

const Service = require('../models/Service');
const multer = require('multer');
const { saveImage, deleteImageByUrl } = require('../utils/mediaStorage');

// Keep uploads in memory so they can be persisted in MongoDB on serverless hosts.
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Only JPG, PNG, GIF, and WebP images are allowed'));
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
    let newImageUrl = '';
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
            newImageUrl = await saveImage(req.file, 'service');
            serviceData.image = newImageUrl;
        }

        const service = await Service.create(serviceData);

        res.status(201).json({
            success: true,
            message: 'Service created successfully',
            service
        });
    } catch (error) {
        if (newImageUrl) {
            await deleteImageByUrl(newImageUrl).catch(() => {});
        }
        next(error);
    }
};

// @desc    Update service
// @route   PATCH /api/services/:id
// @access  Private/Admin
exports.updateService = async (req, res, next) => {
    let newImageUrl = '';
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

        const currentService = await Service.findById(req.params.id);
        if (!currentService) {
            return res.status(404).json({ success: false, message: 'Service not found' });
        }

        if (req.file) {
            newImageUrl = await saveImage(req.file, 'service');
            updateData.image = newImageUrl;
        }

        const service = await Service.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );

        if (newImageUrl && currentService.image !== newImageUrl) {
            await deleteImageByUrl(currentService.image).catch(() => {});
        }

        res.json({
            success: true,
            message: 'Service updated successfully',
            service
        });
    } catch (error) {
        if (newImageUrl) {
            await deleteImageByUrl(newImageUrl).catch(() => {});
        }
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

        await deleteImageByUrl(service.image).catch(() => {});

        res.json({
            success: true,
            message: 'Service deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

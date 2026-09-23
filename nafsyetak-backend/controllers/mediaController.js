const mongoose = require('mongoose');
const Media = require('../models/Media');

// @desc    Serve a persisted image
// @route   GET /api/media/:id
// @access  Public
exports.getMedia = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({ success: false, message: 'Image not found' });
        }

        const media = await Media.findById(req.params.id);
        if (!media) {
            return res.status(404).json({ success: false, message: 'Image not found' });
        }

        res.set({
            'Content-Type': media.contentType,
            'Content-Length': media.data.length,
            'Cache-Control': 'public, max-age=31536000, immutable',
            'X-Content-Type-Options': 'nosniff'
        });
        return res.send(media.data);
    } catch (error) {
        return next(error);
    }
};

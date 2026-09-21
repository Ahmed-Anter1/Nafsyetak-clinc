const express = require('express');
const router = express.Router();
const ClinicSettings = require('../models/ClinicSettings');

// @desc    Get public clinic settings
// @route   GET /api/clinic
// @access  Public
router.get('/', async (req, res, next) => {
    try {
        const settings = await ClinicSettings.getSettings();

        // Return only public information
        const publicSettings = {
            name: settings.name,
            description: settings.description,
            mission: settings.mission,
            workingHours: settings.workingHours,
            contactInfo: settings.contactInfo,
            socialMedia: settings.socialMedia,
            doctorImage: settings.doctorImage
        };

        res.json({
            success: true,
            settings: publicSettings
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;

const mongoose = require('mongoose');

const clinicSettingsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        default: 'Nafsyetak Mental Health Clinic'
    },
    description: {
        type: String,
        default: 'Professional mental health and psychotherapy services'
    },
    mission: {
        type: String,
        default: ''
    },
    workingHours: [{
        day: {
            type: String,
            enum: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            required: true
        },
        startTime: {
            type: String,
            required: true,
            default: '09:00'
        },
        endTime: {
            type: String,
            required: true,
            default: '18:00'
        },
        isOpen: {
            type: Boolean,
            default: true
        }
    }],
    slotDuration: {
        type: Number,
        default: 60, // minutes
        min: 15,
        max: 240
    },
    contactInfo: {
        phone: String,
        email: String,
        address: String,
        city: String,
        country: String
    },
    socialMedia: {
        facebook: String,
        instagram: String,
        twitter: String,
        linkedin: String
    },
    doctorImage: {
        type: String,
        default: '/dr-photo.jpg'
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Ensure only one settings document exists (singleton pattern)
clinicSettingsSchema.statics.getSettings = async function () {
    let settings = await this.findOne();
    if (!settings) {
        // Create default settings
        settings = await this.create({
            name: process.env.CLINIC_NAME || 'Nafsyetak Mental Health Clinic',
            workingHours: [
                { day: 'Sunday', startTime: '17:00', endTime: '22:00', isOpen: true },
                { day: 'Monday', startTime: '17:00', endTime: '22:00', isOpen: true },
                { day: 'Tuesday', startTime: '17:00', endTime: '22:00', isOpen: true },
                { day: 'Wednesday', startTime: '17:00', endTime: '22:00', isOpen: true },
                { day: 'Thursday', startTime: '17:00', endTime: '22:00', isOpen: true },
                { day: 'Friday', startTime: '00:00', endTime: '00:00', isOpen: false },
                { day: 'Saturday', startTime: '17:00', endTime: '22:00', isOpen: true }
            ],
            slotDuration: parseInt(process.env.SLOT_DURATION) || 60
        });
    }
    return settings;
};

module.exports = mongoose.model('ClinicSettings', clinicSettingsSchema);

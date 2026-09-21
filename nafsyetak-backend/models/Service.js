const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Service name is required'],
        trim: true,
        unique: true
    },
    description: {
        type: String,
        required: [true, 'Service description is required']
    },
    duration: {
        type: Number,
        required: [true, 'Duration is required'],
        default: 60 // minutes
    },
    price: {
        type: Number,
        default: 0
    },
    category: {
        type: String,
        required: true,
        enum: ['individual', 'couples', 'family', 'package', 'other'],
        default: 'individual'
    },
    image: {
        type: String,
        default: ''
    },
    targetAudience: {
        type: String,
        default: ''
    },
    isActive: {
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Service', serviceSchema);

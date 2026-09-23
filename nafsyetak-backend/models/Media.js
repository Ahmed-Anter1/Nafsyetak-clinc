const mongoose = require('mongoose');

const mediaSchema = new mongoose.Schema({
    filename: {
        type: String,
        required: true,
        trim: true
    },
    contentType: {
        type: String,
        required: true,
        enum: ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
    },
    data: {
        type: Buffer,
        required: true
    },
    purpose: {
        type: String,
        default: 'service'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Media', mediaSchema);

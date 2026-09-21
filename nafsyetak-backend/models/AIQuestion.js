const mongoose = require('mongoose');

const aiQuestionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null // Can be null for anonymous users
    },
    sessionId: {
        type: String,
        required: true,
        index: true
    },
    type: {
        type: String,
        enum: ['chat', 'infographic', 'mood', 'tips'],
        required: true
    },
    messages: [{
        role: {
            type: String,
            enum: ['user', 'assistant', 'system'],
            required: true
        },
        content: {
            type: String,
            required: true
        },
        timestamp: {
            type: Date,
            default: Date.now
        }
    }],
    metadata: {
        // For storing generated images, infographic data, mood selection, etc.
        generatedImage: String,
        mood: String,
        topic: String,
        svgData: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Indexes for efficient queries
aiQuestionSchema.index({ sessionId: 1, createdAt: -1 });
aiQuestionSchema.index({ user: 1, type: 1 });
aiQuestionSchema.index({ type: 1, createdAt: -1 });

module.exports = mongoose.model('AIQuestion', aiQuestionSchema);

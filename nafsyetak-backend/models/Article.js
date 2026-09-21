const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Article title is required'],
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    content: {
        type: String,
        required: [true, 'Article content is required']
    },
    excerpt: {
        type: String,
        default: ''
    },
    featuredImage: {
        type: String,
        default: ''
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    tags: [{
        type: String,
        trim: true
    }],
    category: {
        type: String,
        default: 'general',
        trim: true
    },
    published: {
        type: Boolean,
        default: false
    },
    publishedAt: {
        type: Date
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update publishedAt when published status changes to true
articleSchema.pre('save', function (next) {
    if (this.isModified('published') && this.published && !this.publishedAt) {
        this.publishedAt = new Date();
    }
    this.updatedAt = new Date();
    next();
});

// Index for search and filtering
articleSchema.index({ title: 'text', content: 'text', excerpt: 'text' });
articleSchema.index({ slug: 1 });
articleSchema.index({ published: 1, publishedAt: -1 });
articleSchema.index({ category: 1 });

module.exports = mongoose.model('Article', articleSchema);

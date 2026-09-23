const Article = require('../models/Article');
const groqService = require('../services/groqService');
const multer = require('multer');
const { saveImage, deleteImageByUrl } = require('../utils/mediaStorage');

exports.upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5242880 },
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('Only JPG, PNG, GIF, and WebP images are allowed'));
        }
    }
});

// Generate slug from title
function generateSlug(title) {
    return title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

// @desc    Get all articles (published or all for admin)
// @route   GET /api/articles?includeUnpublished=true
// @access  Public (published only) / Admin (all)
exports.getArticles = async (req, res, next) => {
    try {
        const { search, category, page = 1, limit = 10, includeUnpublished } = req.query;
        const filter = {};

        // Only filter by published if not including unpublished (for admin)
        if (includeUnpublished !== 'true') {
            filter.published = true;
        }

        if (search) {
            filter.$text = { $search: search };
        }

        if (category) {
            filter.category = category;
        }

        const skip = (parseInt(page) - 1) * parseInt(limit);
        const articles = await Article.find(filter)
            .populate('author', 'name')
            .sort({ createdAt: -1 })
            .limit(parseInt(limit))
            .skip(skip)
            .select('-content');

        const total = await Article.countDocuments(filter);

        res.json({
            success: true,
            count: articles.length,
            total,
            page: parseInt(page),
            pages: Math.ceil(total / parseInt(limit)),
            articles
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get article by slug
// @route   GET /api/articles/:slug
// @access  Public
exports.getArticleBySlug = async (req, res, next) => {
    try {
        const article = await Article.findOne({
            slug: req.params.slug,
            published: true
        }).populate('author', 'name');

        if (!article) {
            return res.status(404).json({
                success: false,
                message: 'Article not found'
            });
        }

        res.json({
            success: true,
            article
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create article (Admin)
// @route   POST /api/articles
// @access  Private/Admin
exports.createArticle = async (req, res, next) => {
    let newImageUrl = '';
    try {
        const { title, content, excerpt, tags, category, published, slug } = req.body;

        const articleData = {
            title,
            slug: slug || generateSlug(title),
            content,
            excerpt,
            tags: tags ? (Array.isArray(tags) ? tags : tags.split(',').map(t => t.trim())) : [],
            category,
            published: published === 'true' || published === true,
            author: req.user._id
        };

        if (req.file) {
            newImageUrl = await saveImage(req.file, 'article');
            articleData.featuredImage = newImageUrl;
        }

        const article = await Article.create(articleData);

        res.status(201).json({
            success: true,
            message: 'Article created successfully',
            article
        });
    } catch (error) {
        if (newImageUrl) {
            await deleteImageByUrl(newImageUrl).catch(() => {});
        }
        next(error);
    }
};

// @desc    Update article (Admin)
// @route   PATCH /api/articles/:id
// @access  Private/Admin
exports.updateArticle = async (req, res, next) => {
    let newImageUrl = '';
    try {
        const { title, content, excerpt, tags, category, published, slug } = req.body;

        const updateData = {
            title,
            content,
            excerpt,
            tags: tags ? (Array.isArray(tags) ? tags : tags.split(',').map(t => t.trim())) : undefined,
            category,
            published: published === 'true' || published === true
        };

        if (title) {
            updateData.slug = slug || generateSlug(title);
        }

        const currentArticle = await Article.findById(req.params.id);
        if (!currentArticle) {
            return res.status(404).json({ success: false, message: 'Article not found' });
        }

        if (req.file) {
            newImageUrl = await saveImage(req.file, 'article');
            updateData.featuredImage = newImageUrl;
        }

        const article = await Article.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );

        if (newImageUrl && currentArticle.featuredImage !== newImageUrl) {
            await deleteImageByUrl(currentArticle.featuredImage).catch(() => {});
        }

        res.json({
            success: true,
            message: 'Article updated successfully',
            article
        });
    } catch (error) {
        if (newImageUrl) {
            await deleteImageByUrl(newImageUrl).catch(() => {});
        }
        next(error);
    }
};

// @desc    Delete article (Admin)
// @route   DELETE /api/articles/:id
// @access  Private/Admin
exports.deleteArticle = async (req, res, next) => {
    try {
        const article = await Article.findByIdAndDelete(req.params.id);

        if (!article) {
            return res.status(404).json({
                success: false,
                message: 'Article not found'
            });
        }

        await deleteImageByUrl(article.featuredImage).catch(() => {});

        res.json({
            success: true,
            message: 'Article deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

// @desc    AI assist for blog content (Admin)
// @route   POST /api/articles/ai-assist
// @access  Private/Admin
exports.aiAssist = async (req, res, next) => {
    try {
        const { type, input } = req.body;

        if (!type || !input) {
            return res.status(400).json({
                success: false,
                message: 'Type and input are required'
            });
        }

        let result;

        switch (type) {
            case 'title':
                result = await groqService.chatCompletion([
                    { role: 'system', content: 'Generate an SEO-friendly, engaging blog title. Return only the title, nothing else.' },
                    { role: 'user', content: `Generate a blog title for: ${input}` }
                ], { temperature: 0.8, max_tokens: 100 });
                break;

            case 'summary':
                result = await groqService.chatCompletion([
                    { role: 'system', content: 'Create a concise, engaging summary (2-3 sentences). Return only the summary.' },
                    { role: 'user', content: `Summarize this content: ${input.substring(0, 1000)}` }
                ], { temperature: 0.7, max_tokens: 200 });
                break;

            case 'seo':
                result = await groqService.chatCompletion([
                    { role: 'system', content: 'Generate SEO meta description (150-160 characters). Return only the description.' },
                    { role: 'user', content: `Generate SEO description for: ${input}` }
                ], { temperature: 0.7, max_tokens: 100 });
                break;

            default:
                return res.status(400).json({
                    success: false,
                    message: 'Invalid AI assist type'
                });
        }

        res.json({
            success: true,
            type,
            result: result.trim()
        });
    } catch (error) {
        next(error);
    }
};

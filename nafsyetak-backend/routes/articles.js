const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');
const { protect, admin } = require('../middleware/auth');

// Public routes
router.get('/', articleController.getArticles);
router.get('/:slug', articleController.getArticleBySlug);

// Admin routes
router.post('/', protect, admin, articleController.upload.single('featuredImage'), articleController.createArticle);
router.patch('/:id', protect, admin, articleController.upload.single('featuredImage'), articleController.updateArticle);
router.delete('/:id', protect, admin, articleController.deleteArticle);
router.post('/ai-assist', protect, admin, articleController.aiAssist);

module.exports = router;

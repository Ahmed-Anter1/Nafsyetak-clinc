const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const { protect, optionalAuth } = require('../middleware/auth');
const { aiLimiter } = require('../middleware/rateLimiter');

// AI routes (public with optional auth for tracking)
router.post('/chat', aiLimiter, optionalAuth, aiController.chat);
router.post('/infographic', aiLimiter, optionalAuth, aiController.generateInfographic);
router.post('/mood', aiLimiter, optionalAuth, aiController.generateMoodVisualization);
router.post('/tips', aiLimiter, optionalAuth, aiController.generateTips);

// User history (protected)
router.get('/history', protect, aiController.getHistory);

// Admin logs
router.get('/logs', protect, require('../middleware/auth').admin, aiController.getLogs);

module.exports = router;

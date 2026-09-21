const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const { protect, admin } = require('../middleware/auth');
const { contactLimiter } = require('../middleware/rateLimiter');

// Public route
router.post('/', contactLimiter, contactController.submitContact);

// Admin routes
router.get('/', protect, admin, contactController.getAllMessages);
router.patch('/:id', protect, admin, contactController.updateMessage);
router.delete('/:id', protect, admin, contactController.deleteMessage);

module.exports = router;

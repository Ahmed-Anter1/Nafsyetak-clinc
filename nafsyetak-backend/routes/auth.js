const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const {
    authLimiter,
    forgotPasswordLimiter,
    resetPasswordLimiter
} = require('../middleware/rateLimiter');

// Public routes
router.post('/signup', authLimiter, authController.signupValidation, validate, authController.signup);
router.post('/login', authLimiter, authController.loginValidation, validate, authController.login);
router.post('/forgot-password', forgotPasswordLimiter, authController.forgotPasswordValidation, validate, authController.forgotPassword);
router.patch('/reset-password/:token', resetPasswordLimiter, authController.resetPasswordValidation, validate, authController.resetPassword);

// Protected routes
router.get('/me', protect, authController.getMe);
router.patch('/profile', protect, authController.updateProfile);
router.patch('/password', protect, authController.changePassword);

module.exports = router;

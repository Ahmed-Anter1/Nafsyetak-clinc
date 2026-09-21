const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const { protect, admin } = require('../middleware/auth');

// Public route
router.get('/available-slots', bookingController.getAvailableSlots);

// User routes (protected)
router.post('/', protect, bookingController.createBooking);
router.get('/mine', protect, bookingController.getMyBookings);
router.patch('/:id/cancel', protect, bookingController.cancelBooking);

// Admin routes
router.get('/', protect, admin, bookingController.getAllBookings);
router.patch('/:id', protect, admin, bookingController.updateBookingStatus);
router.post('/admin', protect, admin, bookingController.adminCreateBooking);

module.exports = router;

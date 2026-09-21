const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/serviceController');
const { protect, admin } = require('../middleware/auth');

// Public routes
router.get('/', serviceController.getServices);
router.get('/:id', serviceController.getServiceById);

// Admin routes
router.post('/', protect, admin, serviceController.upload.single('image'), serviceController.createService);
router.patch('/:id', protect, admin, serviceController.upload.single('image'), serviceController.updateService);
router.delete('/:id', protect, admin, serviceController.deleteService);

module.exports = router;

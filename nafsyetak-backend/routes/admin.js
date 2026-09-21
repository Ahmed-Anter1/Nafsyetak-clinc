const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { protect, admin } = require('../middleware/auth');
const fileUpload = require('express-fileupload');

// All routes require admin authentication
router.use(protect, admin);

router.get('/dashboard', adminController.getDashboardStats);
router.get('/users', adminController.getAllUsers);
router.post('/users', adminController.createAdmin); // New
router.patch('/users/:id', adminController.updateUser);
router.delete('/users/:id', adminController.deleteUser);
router.get('/settings', adminController.getSettings);
router.patch('/settings', adminController.updateSettings);
router.post('/upload-doctor-photo', fileUpload(), adminController.uploadDoctorPhoto); // New
router.patch('/password', adminController.changeAdminPassword);

module.exports = router;

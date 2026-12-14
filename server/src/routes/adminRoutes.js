const express = require('express');
const adminController = require('../controllers/adminController');
const validate = require('../middleware/validateMiddleware');
const { protect, authorize } = require('../middleware/authMiddleware');
const { categorySchema, locationSchema } = require('../validators/adminValidator');

const router = express.Router();

// Students & Admin
router.get('/categories', protect, adminController.listCategories);
router.get('/locations', protect, adminController.listLocations);
router.get('/notifications', protect, adminController.listNotifications);
router.patch('/notifications/read-all', protect, adminController.markNotificationsRead);

// Admin only
router.get('/admin/students', protect, authorize('admin'), adminController.listStudents);
router.patch('/admin/students/:id/toggle-status', protect, authorize('admin'), adminController.toggleStudentStatus);
router.get('/admin/activity-logs', protect, authorize('admin'), adminController.getActivityLogs);
router.get('/analytics', protect, authorize('admin'), adminController.getAnalytics);

router.post('/categories', protect, authorize('admin'), validate(categorySchema), adminController.createCategory);
router.delete('/categories/:id', protect, authorize('admin'), adminController.deleteCategory);

router.post('/locations', protect, authorize('admin'), validate(locationSchema), adminController.createLocation);
router.delete('/locations/:id', protect, authorize('admin'), adminController.deleteLocation);

module.exports = router;

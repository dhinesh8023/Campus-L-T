const db = require('../config/db');
const asyncHandler = require('../utils/asyncHandler');
const adminService = require('../services/adminService');
const auditService = require('../services/auditService');

exports.listStudents = asyncHandler(async (req, res) => {
  const students = await adminService.listStudents();
  res.status(200).json({ success: true, data: students });
});

exports.toggleStudentStatus = asyncHandler(async (req, res) => {
  const student = await adminService.toggleStudentStatus(req.params.id);
  res.status(200).json({ success: true, data: student });
});

exports.getAnalytics = asyncHandler(async (req, res) => {
  const data = await adminService.getAnalytics();
  res.status(200).json({ success: true, data });
});

exports.listCategories = asyncHandler(async (req, res) => {
  const { rows } = await db.query('SELECT * FROM categories ORDER BY name ASC');
  res.status(200).json({ success: true, data: rows });
});

exports.createCategory = asyncHandler(async (req, res) => {
  const { rows } = await db.query(
    'INSERT INTO categories (name, icon) VALUES ($1, $2) RETURNING *',
    [req.body.name, req.body.icon || 'Package']
  );
  res.status(201).json({ success: true, data: rows[0] });
});

exports.deleteCategory = asyncHandler(async (req, res) => {
  await db.query('DELETE FROM categories WHERE id = $1', [req.params.id]);
  res.status(200).json({ success: true, message: 'Category deleted.' });
});

exports.listLocations = asyncHandler(async (req, res) => {
  const { rows } = await db.query('SELECT * FROM locations ORDER BY name ASC');
  res.status(200).json({ success: true, data: rows });
});

exports.createLocation = asyncHandler(async (req, res) => {
  const { rows } = await db.query(
    'INSERT INTO locations (name, building) VALUES ($1, $2) RETURNING *',
    [req.body.name, req.body.building]
  );
  res.status(201).json({ success: true, data: rows[0] });
});

exports.deleteLocation = asyncHandler(async (req, res) => {
  await db.query('DELETE FROM locations WHERE id = $1', [req.params.id]);
  res.status(200).json({ success: true, message: 'Location deleted.' });
});

exports.listNotifications = asyncHandler(async (req, res) => {
  const { rows } = await db.query(
    'SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC',
    [req.user.id]
  );
  res.status(200).json({ success: true, data: rows });
});

exports.markNotificationsRead = asyncHandler(async (req, res) => {
  await db.query('UPDATE notifications SET is_read = TRUE WHERE user_id = $1', [req.user.id]);
  res.status(200).json({ success: true, message: 'All notifications marked as read.' });
});

exports.getActivityLogs = asyncHandler(async (req, res) => {
  const logs = await auditService.getLogs(100);
  res.status(200).json({ success: true, data: logs });
});

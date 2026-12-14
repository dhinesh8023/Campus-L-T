const asyncHandler = require('../utils/asyncHandler');
const authService = require('../services/authService');

exports.registerStudent = asyncHandler(async (req, res) => {
  const result = await authService.registerStudent(req.body);
  res.status(201).json({ success: true, data: result });
});

exports.loginStudent = asyncHandler(async (req, res) => {
  const result = await authService.login({ ...req.body, expectedRole: 'student' });
  res.status(200).json({ success: true, data: result });
});

exports.loginAdmin = asyncHandler(async (req, res) => {
  const result = await authService.login({ ...req.body, expectedRole: 'admin' });
  res.status(200).json({ success: true, data: result });
});

exports.logout = asyncHandler(async (req, res) => {
  res.status(200).json({ success: true, message: 'Logged out successfully. Discard token on client.' });
});

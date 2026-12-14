const express = require('express');
const authController = require('../controllers/authController');
const validate = require('../middleware/validateMiddleware');
const { protect } = require('../middleware/authMiddleware');
const { registerSchema, loginSchema } = require('../validators/authValidator');

const router = express.Router();

router.post('/register', validate(registerSchema), authController.registerStudent);
router.post('/login/student', validate(loginSchema), authController.loginStudent);
router.post('/login/admin', validate(loginSchema), authController.loginAdmin);
router.post('/logout', protect, authController.logout);

module.exports = router;

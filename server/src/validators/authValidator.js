const { z } = require('zod');

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  regNo: z.string().min(4, 'Register number is required'),
  email: z.string().email('Valid email is required'),
  department: z.string().min(2, 'Department is required'),
  phone: z.string().optional(),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const loginSchema = z.object({
  identifier: z.string().min(2, 'Register number or Admin ID is required'),
  password: z.string().min(4, 'Password is required'),
});

module.exports = { registerSchema, loginSchema };

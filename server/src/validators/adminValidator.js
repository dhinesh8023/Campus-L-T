const { z } = require('zod');

const categorySchema = z.object({
  name: z.string().min(2).max(80),
  icon: z.string().optional(),
});

const locationSchema = z.object({
  name: z.string().min(2).max(120),
  building: z.string().min(2).max(120),
});

const updateProfileSchema = z.object({
  name: z.string().min(2).optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  department: z.string().min(2).optional(),
});

module.exports = { categorySchema, locationSchema, updateProfileSchema };

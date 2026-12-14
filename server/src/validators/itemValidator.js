const { z } = require('zod');

const createItemSchema = z.object({
  title: z.string().min(2, 'Title is required').max(160),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  categoryId: z.number().int().positive().optional(),
  locationId: z.number().int().positive().optional(),
  verificationHint: z.string().optional(),
  imageUrl: z.string().url().optional().nullable(),
  reportedDate: z.string().optional(),
});

const updateItemSchema = createItemSchema.partial().extend({
  status: z.enum(['open', 'claimed', 'closed']).optional(),
});

module.exports = { createItemSchema, updateItemSchema };

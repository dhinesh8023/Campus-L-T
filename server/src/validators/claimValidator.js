const { z } = require('zod');

const createClaimSchema = z.object({
  itemId: z.number().int().positive(),
  proofDescription: z.string().min(10, 'Proof description must be at least 10 characters'),
});

const reviewClaimSchema = z.object({
  status: z.enum(['approved', 'rejected']),
});

module.exports = { createClaimSchema, reviewClaimSchema };

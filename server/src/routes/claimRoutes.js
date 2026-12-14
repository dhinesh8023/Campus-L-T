const express = require('express');
const claimController = require('../controllers/claimController');
const validate = require('../middleware/validateMiddleware');
const { protect, authorize } = require('../middleware/authMiddleware');
const { createClaimSchema, reviewClaimSchema } = require('../validators/claimValidator');

const router = express.Router();

router.get('/', protect, claimController.listClaims);
router.post('/', protect, authorize('student'), validate(createClaimSchema), claimController.createClaim);
router.patch('/:id/review', protect, authorize('admin'), validate(reviewClaimSchema), claimController.reviewClaim);

module.exports = router;

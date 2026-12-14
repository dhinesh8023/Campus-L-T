const asyncHandler = require('../utils/asyncHandler');
const claimService = require('../services/claimService');

exports.createClaim = asyncHandler(async (req, res) => {
  const claim = await claimService.createClaim(req.user.id, req.body);
  res.status(201).json({ success: true, data: claim });
});

exports.listClaims = asyncHandler(async (req, res) => {
  const claims = await claimService.listClaims(req.user);
  res.status(200).json({ success: true, data: claims });
});

exports.reviewClaim = asyncHandler(async (req, res) => {
  const claim = await claimService.reviewClaim(req.params.id, req.user.id, req.body.status);
  res.status(200).json({ success: true, data: claim });
});

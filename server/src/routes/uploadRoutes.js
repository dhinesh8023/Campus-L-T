const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { uploadBufferToCloudinary } = require('../config/cloudinary');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');

const router = express.Router();

router.post(
  '/',
  protect,
  upload.array('images', 5),
  asyncHandler(async (req, res) => {
    if (!req.files || req.files.length === 0) {
      throw new AppError('Please select at least one image to upload.', 400);
    }
    const uploaded = await Promise.all(
      req.files.map((file) => uploadBufferToCloudinary(file.buffer))
    );
    res.status(201).json({ success: true, data: uploaded });
  })
);

module.exports = router;

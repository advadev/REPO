const express = require('express');
const {
  uploadImage,
  uploadImages,
  deleteImage,
} = require('../controllers/uploadController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../config/multer');

const router = express.Router();

// All routes require authentication
router.use(protect);
router.use(authorize('admin', 'staff'));

// Upload single image
router.post('/image', upload.single('image'), uploadImage);

// Upload multiple images (max 10)
router.post('/images', upload.array('images', 10), uploadImages);

// Delete image (admin only)
router.delete('/:publicId', authorize('admin'), deleteImage);

module.exports = router;

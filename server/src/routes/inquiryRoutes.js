const express = require('express');
const {
  submitInquiry,
  getInquiries,
  getInquiry,
  deleteInquiry,
} = require('../controllers/inquiryController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Public route
router.post('/', submitInquiry);

// Protected routes - Admin only
router.get('/', protect, authorize('admin'), getInquiries);
router.get('/:id', protect, authorize('admin'), getInquiry);
router.delete('/:id', protect, authorize('admin'), deleteInquiry);

module.exports = router;

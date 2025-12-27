const express = require('express');
const {
  subscribe,
  getSubscriptions,
  deleteSubscription,
  unsubscribe,
} = require('../controllers/subscriptionController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.post('/', subscribe);
router.post('/unsubscribe', unsubscribe);

// Protected routes - Admin only
router.get('/', protect, authorize('admin'), getSubscriptions);
router.delete('/:id', protect, authorize('admin'), deleteSubscription);

module.exports = router;

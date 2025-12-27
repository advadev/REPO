const express = require('express');
const {
  getVenues,
  getVenue,
  createVenue,
  updateVenue,
  deleteVenue,
} = require('../controllers/venueController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.get('/', getVenues);
router.get('/:id', getVenue);

// Protected routes - Admin only
router.post('/', protect, authorize('admin'), createVenue);
router.put('/:id', protect, authorize('admin'), updateVenue);
router.delete('/:id', protect, authorize('admin'), deleteVenue);

module.exports = router;

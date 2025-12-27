const express = require('express');
const {
  getFacilities,
  getFacility,
  createFacility,
  updateFacility,
  deleteFacility,
} = require('../controllers/facilityController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.get('/', getFacilities);
router.get('/:id', getFacility);

// Protected routes
router.post('/', protect, authorize('admin'), createFacility);
router.put('/:id', protect, authorize('admin', 'staff'), updateFacility);
router.delete('/:id', protect, authorize('admin'), deleteFacility);

module.exports = router;

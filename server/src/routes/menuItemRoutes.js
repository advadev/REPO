const express = require('express');
const {
  getMenuItems,
  getMenuItemsByFacility,
  getMenuItem,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} = require('../controllers/menuItemController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.get('/', getMenuItems);
router.get('/facility/:slug', getMenuItemsByFacility);
router.get('/:id', getMenuItem);

// Protected routes - Admin and Staff
router.post('/', protect, authorize('admin', 'staff'), createMenuItem);
router.put('/:id', protect, authorize('admin', 'staff'), updateMenuItem);
router.delete('/:id', protect, authorize('admin', 'staff'), deleteMenuItem);

module.exports = router;

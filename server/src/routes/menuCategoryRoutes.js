const express = require('express');
const {
  getMenuCategories,
  getMenuCategory,
  createMenuCategory,
  updateMenuCategory,
  deleteMenuCategory,
} = require('../controllers/menuCategoryController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.get('/', getMenuCategories);
router.get('/:id', getMenuCategory);

// Protected routes - Admin only
router.post('/', protect, authorize('admin'), createMenuCategory);
router.put('/:id', protect, authorize('admin'), updateMenuCategory);
router.delete('/:id', protect, authorize('admin'), deleteMenuCategory);

module.exports = router;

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

// Protected routes - Admin and Staff
router.post('/', protect, authorize('admin', 'staff'), createMenuCategory);
router.put('/:id', protect, authorize('admin', 'staff'), updateMenuCategory);
router.delete('/:id', protect, authorize('admin', 'staff'), deleteMenuCategory);

module.exports = router;

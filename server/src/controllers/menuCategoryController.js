const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');
const { MenuCategory } = require('../models');

/**
 * @desc    Get all menu categories
 * @route   GET /api/v1/menu-categories
 * @access  Public
 */
const getMenuCategories = asyncHandler(async (req, res, next) => {
  const categories = await MenuCategory.find()
    .populate('venue', 'name type slug')
    .sort({ order: 1 });

  res.status(200).json({
    success: true,
    count: categories.length,
    data: categories,
  });
});

/**
 * @desc    Get single menu category
 * @route   GET /api/v1/menu-categories/:id
 * @access  Public
 */
const getMenuCategory = asyncHandler(async (req, res, next) => {
  const category = await MenuCategory.findById(req.params.id).populate(
    'venue',
    'name type slug'
  );

  if (!category) {
    return next(
      new ErrorResponse('Menu category not found', 404, 'CATEGORY_NOT_FOUND')
    );
  }

  res.status(200).json({
    success: true,
    data: category,
  });
});

/**
 * @desc    Create new menu category
 * @route   POST /api/v1/menu-categories
 * @access  Private (Admin only)
 */
const createMenuCategory = asyncHandler(async (req, res, next) => {
  const category = await MenuCategory.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Menu category created successfully',
    data: category,
  });
});

/**
 * @desc    Update menu category
 * @route   PUT /api/v1/menu-categories/:id
 * @access  Private (Admin only)
 */
const updateMenuCategory = asyncHandler(async (req, res, next) => {
  let category = await MenuCategory.findById(req.params.id);

  if (!category) {
    return next(
      new ErrorResponse('Menu category not found', 404, 'CATEGORY_NOT_FOUND')
    );
  }

  category = await MenuCategory.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: 'Menu category updated successfully',
    data: category,
  });
});

/**
 * @desc    Delete menu category
 * @route   DELETE /api/v1/menu-categories/:id
 * @access  Private (Admin only)
 */
const deleteMenuCategory = asyncHandler(async (req, res, next) => {
  const category = await MenuCategory.findById(req.params.id);

  if (!category) {
    return next(
      new ErrorResponse('Menu category not found', 404, 'CATEGORY_NOT_FOUND')
    );
  }

  await category.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Menu category deleted successfully',
    data: {},
  });
});

module.exports = {
  getMenuCategories,
  getMenuCategory,
  createMenuCategory,
  updateMenuCategory,
  deleteMenuCategory,
};

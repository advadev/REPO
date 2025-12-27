const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');
const { MenuItem } = require('../models');

/**
 * @desc    Get all menu items
 * @route   GET /api/v1/menu-items
 * @access  Public
 */
const getMenuItems = asyncHandler(async (req, res, next) => {
  const items = await MenuItem.find()
    .populate('category', 'name')
    .populate('venue', 'name type slug')
    .sort({ order: 1 });

  res.status(200).json({
    success: true,
    count: items.length,
    data: items,
  });
});

/**
 * @desc    Get single menu item
 * @route   GET /api/v1/menu-items/:id
 * @access  Public
 */
const getMenuItem = asyncHandler(async (req, res, next) => {
  const item = await MenuItem.findById(req.params.id)
    .populate('category', 'name')
    .populate('venue', 'name type slug');

  if (!item) {
    return next(
      new ErrorResponse('Menu item not found', 404, 'ITEM_NOT_FOUND')
    );
  }

  res.status(200).json({
    success: true,
    data: item,
  });
});

/**
 * @desc    Create new menu item
 * @route   POST /api/v1/menu-items
 * @access  Private (Admin only)
 */
const createMenuItem = asyncHandler(async (req, res, next) => {
  const item = await MenuItem.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Menu item created successfully',
    data: item,
  });
});

/**
 * @desc    Update menu item
 * @route   PUT /api/v1/menu-items/:id
 * @access  Private (Admin only)
 */
const updateMenuItem = asyncHandler(async (req, res, next) => {
  let item = await MenuItem.findById(req.params.id);

  if (!item) {
    return next(
      new ErrorResponse('Menu item not found', 404, 'ITEM_NOT_FOUND')
    );
  }

  item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: 'Menu item updated successfully',
    data: item,
  });
});

/**
 * @desc    Delete menu item
 * @route   DELETE /api/v1/menu-items/:id
 * @access  Private (Admin only)
 */
const deleteMenuItem = asyncHandler(async (req, res, next) => {
  const item = await MenuItem.findById(req.params.id);

  if (!item) {
    return next(
      new ErrorResponse('Menu item not found', 404, 'ITEM_NOT_FOUND')
    );
  }

  await item.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Menu item deleted successfully',
    data: {},
  });
});

module.exports = {
  getMenuItems,
  getMenuItem,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
};

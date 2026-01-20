const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');
const { MenuCategory, Venue, Facility } = require('../models');

/**
 * Helper function to check if staff has access to a venue
 * Staff can access a venue if they have a facility assigned that matches the venue type
 */
const checkVenueAccess = async (user, venueId) => {
  // Admin has access to all venues
  if (user.role === 'admin') {
    return true;
  }

  // Get the venue
  const venue = await Venue.findById(venueId);
  if (!venue) {
    return false;
  }

  // Get staff's assigned facilities
  const facilities = await Facility.find({
    _id: { $in: user.assignedFacilities },
  });

  // Check if any assigned facility matches the venue type
  const hasAccess = facilities.some(facility => facility.type === venue.type);

  return hasAccess;
};

/**
 * @desc    Get all menu categories (with pagination)
 * @route   GET /api/v1/menu-categories
 * @query   page, limit, venue
 * @access  Public
 */
const getMenuCategories = asyncHandler(async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 50;
  const skip = (page - 1) * limit;

  // Build filter
  const filter = {};
  if (req.query.venue) {
    filter.venue = req.query.venue;
  }

  const [categories, total] = await Promise.all([
    MenuCategory.find(filter)
      .populate('venue', 'name type slug')
      .sort({ order: 1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    MenuCategory.countDocuments(filter)
  ]);

  res.status(200).json({
    success: true,
    count: categories.length,
    total,
    page,
    pages: Math.ceil(total / limit),
    data: categories,
  });
});

/**
 * @desc    Get single menu category
 * @route   GET /api/v1/menu-categories/:id
 * @access  Public
 */
const getMenuCategory = asyncHandler(async (req, res, next) => {
  const category = await MenuCategory.findById(req.params.id)
    .populate('venue', 'name type slug')
    .lean();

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
 * @access  Private (Admin/Staff)
 */
const createMenuCategory = asyncHandler(async (req, res, next) => {
  // Check if staff has access to this venue
  if (req.user.role === 'staff') {
    const hasAccess = await checkVenueAccess(req.user, req.body.venue);
    if (!hasAccess) {
      return next(
        new ErrorResponse(
          'You do not have access to create menu categories for this venue',
          403,
          'VENUE_ACCESS_DENIED'
        )
      );
    }
  }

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
 * @access  Private (Admin/Staff)
 */
const updateMenuCategory = asyncHandler(async (req, res, next) => {
  let category = await MenuCategory.findById(req.params.id);

  if (!category) {
    return next(
      new ErrorResponse('Menu category not found', 404, 'CATEGORY_NOT_FOUND')
    );
  }

  // Check if staff has access to this venue
  if (req.user.role === 'staff') {
    const hasAccess = await checkVenueAccess(req.user, category.venue);
    if (!hasAccess) {
      return next(
        new ErrorResponse(
          'You do not have access to update this menu category',
          403,
          'VENUE_ACCESS_DENIED'
        )
      );
    }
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
 * @access  Private (Admin/Staff)
 */
const deleteMenuCategory = asyncHandler(async (req, res, next) => {
  const category = await MenuCategory.findById(req.params.id);

  if (!category) {
    return next(
      new ErrorResponse('Menu category not found', 404, 'CATEGORY_NOT_FOUND')
    );
  }

  // Check if staff has access to this venue
  if (req.user.role === 'staff') {
    const hasAccess = await checkVenueAccess(req.user, category.venue);
    if (!hasAccess) {
      return next(
        new ErrorResponse(
          'You do not have access to delete this menu category',
          403,
          'VENUE_ACCESS_DENIED'
        )
      );
    }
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

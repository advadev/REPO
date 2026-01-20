const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');
const { MenuItem, Venue, Facility } = require('../models');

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
 * @desc    Get all menu items (with pagination)
 * @route   GET /api/v1/menu-items
 * @query   page, limit, venue
 * @access  Public
 */
const getMenuItems = asyncHandler(async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 50;
  const skip = (page - 1) * limit;

  // Build filter
  const filter = {};
  if (req.query.venue) {
    filter.venue = req.query.venue;
  }

  const [items, total] = await Promise.all([
    MenuItem.find(filter)
      .populate('category', 'name')
      .populate('venue', 'name type slug')
      .sort({ order: 1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    MenuItem.countDocuments(filter)
  ]);

  res.status(200).json({
    success: true,
    count: items.length,
    total,
    page,
    pages: Math.ceil(total / limit),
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
    .populate('venue', 'name type slug')
    .lean();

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
 * @access  Private (Admin/Staff)
 */
const createMenuItem = asyncHandler(async (req, res, next) => {
  // Check if staff has access to this venue
  if (req.user.role === 'staff') {
    const hasAccess = await checkVenueAccess(req.user, req.body.venue);
    if (!hasAccess) {
      return next(
        new ErrorResponse(
          'You do not have access to create menu items for this venue',
          403,
          'VENUE_ACCESS_DENIED'
        )
      );
    }
  }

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
 * @access  Private (Admin/Staff)
 */
const updateMenuItem = asyncHandler(async (req, res, next) => {
  let item = await MenuItem.findById(req.params.id);

  if (!item) {
    return next(
      new ErrorResponse('Menu item not found', 404, 'ITEM_NOT_FOUND')
    );
  }

  // Check if staff has access to this venue
  if (req.user.role === 'staff') {
    const hasAccess = await checkVenueAccess(req.user, item.venue);
    if (!hasAccess) {
      return next(
        new ErrorResponse(
          'You do not have access to update this menu item',
          403,
          'VENUE_ACCESS_DENIED'
        )
      );
    }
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
 * @access  Private (Admin/Staff)
 */
const deleteMenuItem = asyncHandler(async (req, res, next) => {
  const item = await MenuItem.findById(req.params.id);

  if (!item) {
    return next(
      new ErrorResponse('Menu item not found', 404, 'ITEM_NOT_FOUND')
    );
  }

  // Check if staff has access to this venue
  if (req.user.role === 'staff') {
    const hasAccess = await checkVenueAccess(req.user, item.venue);
    if (!hasAccess) {
      return next(
        new ErrorResponse(
          'You do not have access to delete this menu item',
          403,
          'VENUE_ACCESS_DENIED'
        )
      );
    }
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

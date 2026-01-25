const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');
const { MenuItem, Facility } = require('../models');

/**
 * Helper function to check if staff has access to a facility
 */
const checkFacilityAccess = (user, facilityId) => {
  // Admin has access to all facilities
  if (user.role === 'admin') {
    return true;
  }

  // Check if staff has this facility assigned
  const hasAccess = user.assignedFacilities?.some(
    (f) => f.toString() === facilityId.toString()
  );

  return hasAccess;
};

/**
 * @desc    Get all menu items (with pagination)
 * @route   GET /api/v1/menu-items
 * @query   page, limit, facility
 * @access  Public
 */
const getMenuItems = asyncHandler(async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 50;
  const skip = (page - 1) * limit;

  // Build filter
  const filter = {};
  if (req.query.facility) {
    filter.facility = req.query.facility;
  }

  const [items, total] = await Promise.all([
    MenuItem.find(filter)
      .populate('facility', 'name type slug')
      .sort({ order: 1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    MenuItem.countDocuments(filter),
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
 * @desc    Get menu items by facility slug
 * @route   GET /api/v1/menu-items/facility/:slug
 * @access  Public
 */
const getMenuItemsByFacility = asyncHandler(async (req, res, next) => {
  // Find facility by slug
  const facility = await Facility.findOne({ slug: req.params.slug });

  if (!facility) {
    return next(
      new ErrorResponse('Facility not found', 404, 'FACILITY_NOT_FOUND')
    );
  }

  // Check if facility is a restaurant or cafe
  if (!['restaurant', 'cafe'].includes(facility.type)) {
    return next(
      new ErrorResponse(
        'This facility does not have a menu',
        400,
        'NO_MENU_FACILITY'
      )
    );
  }

  // Get all menu items for this facility (frontend handles displaying unavailable items)
  const items = await MenuItem.find({ facility: facility._id })
    .sort({ order: 1, createdAt: -1 })
    .lean();

  res.status(200).json({
    success: true,
    count: items.length,
    facility: {
      _id: facility._id,
      name: facility.name,
      slug: facility.slug,
      type: facility.type,
      description: facility.description,
      thumbnail: facility.thumbnail,
      images: facility.images,
      operatingHours: facility.operatingHours,
      contactInfo: facility.contactInfo,
    },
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
    .populate('facility', 'name type slug')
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
  // Verify facility exists and is restaurant/cafe
  const facility = await Facility.findById(req.body.facility);
  if (!facility) {
    return next(
      new ErrorResponse('Facility not found', 404, 'FACILITY_NOT_FOUND')
    );
  }

  if (!['restaurant', 'cafe'].includes(facility.type)) {
    return next(
      new ErrorResponse(
        'Menu items can only be added to restaurant or cafe facilities',
        400,
        'INVALID_FACILITY_TYPE'
      )
    );
  }

  // Check if staff has access to this facility
  if (req.user.role === 'staff') {
    const hasAccess = checkFacilityAccess(req.user, req.body.facility);
    if (!hasAccess) {
      return next(
        new ErrorResponse(
          'You do not have access to create menu items for this facility',
          403,
          'FACILITY_ACCESS_DENIED'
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

  // Check if staff has access to this facility
  if (req.user.role === 'staff') {
    const hasAccess = checkFacilityAccess(req.user, item.facility);
    if (!hasAccess) {
      return next(
        new ErrorResponse(
          'You do not have access to update this menu item',
          403,
          'FACILITY_ACCESS_DENIED'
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

  // Check if staff has access to this facility
  if (req.user.role === 'staff') {
    const hasAccess = checkFacilityAccess(req.user, item.facility);
    if (!hasAccess) {
      return next(
        new ErrorResponse(
          'You do not have access to delete this menu item',
          403,
          'FACILITY_ACCESS_DENIED'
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
  getMenuItemsByFacility,
  getMenuItem,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
};

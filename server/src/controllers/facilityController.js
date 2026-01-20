const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');
const { Facility } = require('../models');

/**
 * @desc    Get all facilities (with pagination)
 * @route   GET /api/v1/facilities
 * @query   page, limit
 * @access  Public
 */
const getFacilities = asyncHandler(async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const [facilities, total] = await Promise.all([
    Facility.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),  // Returns plain JS objects (5x less memory)
    Facility.countDocuments()
  ]);

  res.status(200).json({
    success: true,
    count: facilities.length,
    total,
    page,
    pages: Math.ceil(total / limit),
    data: facilities,
  });
});

/**
 * @desc    Get single facility
 * @route   GET /api/v1/facilities/:id
 * @access  Public
 */
const getFacility = asyncHandler(async (req, res, next) => {
  const facility = await Facility.findById(req.params.id).lean();

  if (!facility) {
    return next(
      new ErrorResponse('Facility not found', 404, 'FACILITY_NOT_FOUND')
    );
  }

  res.status(200).json({
    success: true,
    data: facility,
  });
});

/**
 * @desc    Create new facility
 * @route   POST /api/v1/facilities
 * @access  Private (Admin only)
 */
const createFacility = asyncHandler(async (req, res, next) => {
  const facility = await Facility.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Facility created successfully',
    data: facility,
  });
});

/**
 * @desc    Update facility
 * @route   PUT /api/v1/facilities/:id
 * @access  Private (Admin or assigned staff)
 */
const updateFacility = asyncHandler(async (req, res, next) => {
  let facility = await Facility.findById(req.params.id);

  if (!facility) {
    return next(
      new ErrorResponse('Facility not found', 404, 'FACILITY_NOT_FOUND')
    );
  }

  // If user is staff, verify they're assigned to this facility
  if (req.user.role === 'staff') {
    if (!req.user.hasAccessToFacility(facility._id)) {
      return next(
        new ErrorResponse(
          'You can only update facilities assigned to you',
          403,
          'FACILITY_ACCESS_DENIED'
        )
      );
    }
  }

  // Update facility
  facility = await Facility.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: 'Facility updated successfully',
    data: facility,
  });
});

/**
 * @desc    Delete facility
 * @route   DELETE /api/v1/facilities/:id
 * @access  Private (Admin only)
 */
const deleteFacility = asyncHandler(async (req, res, next) => {
  const facility = await Facility.findById(req.params.id);

  if (!facility) {
    return next(
      new ErrorResponse('Facility not found', 404, 'FACILITY_NOT_FOUND')
    );
  }

  await facility.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Facility deleted successfully',
    data: {},
  });
});

module.exports = {
  getFacilities,
  getFacility,
  createFacility,
  updateFacility,
  deleteFacility,
};

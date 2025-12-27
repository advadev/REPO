const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');
const { Venue } = require('../models');

/**
 * @desc    Get all venues
 * @route   GET /api/v1/venues
 * @access  Public
 */
const getVenues = asyncHandler(async (req, res, next) => {
  const venues = await Venue.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: venues.length,
    data: venues,
  });
});

/**
 * @desc    Get single venue
 * @route   GET /api/v1/venues/:id
 * @access  Public
 */
const getVenue = asyncHandler(async (req, res, next) => {
  const venue = await Venue.findById(req.params.id);

  if (!venue) {
    return next(new ErrorResponse('Venue not found', 404, 'VENUE_NOT_FOUND'));
  }

  res.status(200).json({
    success: true,
    data: venue,
  });
});

/**
 * @desc    Create new venue
 * @route   POST /api/v1/venues
 * @access  Private (Admin only)
 */
const createVenue = asyncHandler(async (req, res, next) => {
  const venue = await Venue.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Venue created successfully',
    data: venue,
  });
});

/**
 * @desc    Update venue
 * @route   PUT /api/v1/venues/:id
 * @access  Private (Admin only)
 */
const updateVenue = asyncHandler(async (req, res, next) => {
  let venue = await Venue.findById(req.params.id);

  if (!venue) {
    return next(new ErrorResponse('Venue not found', 404, 'VENUE_NOT_FOUND'));
  }

  venue = await Venue.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: 'Venue updated successfully',
    data: venue,
  });
});

/**
 * @desc    Delete venue
 * @route   DELETE /api/v1/venues/:id
 * @access  Private (Admin only)
 */
const deleteVenue = asyncHandler(async (req, res, next) => {
  const venue = await Venue.findById(req.params.id);

  if (!venue) {
    return next(new ErrorResponse('Venue not found', 404, 'VENUE_NOT_FOUND'));
  }

  await venue.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Venue deleted successfully',
    data: {},
  });
});

module.exports = {
  getVenues,
  getVenue,
  createVenue,
  updateVenue,
  deleteVenue,
};

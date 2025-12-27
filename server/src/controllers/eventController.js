const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');
const { Event } = require('../models');

/**
 * @desc    Get all events
 * @route   GET /api/v1/events
 * @access  Public
 */
const getEvents = asyncHandler(async (req, res, next) => {
  const events = await Event.find()
    .populate('facility', 'name type slug')
    .sort({ startDate: -1 });

  res.status(200).json({
    success: true,
    count: events.length,
    data: events,
  });
});

/**
 * @desc    Get single event
 * @route   GET /api/v1/events/:id
 * @access  Public
 */
const getEvent = asyncHandler(async (req, res, next) => {
  const event = await Event.findById(req.params.id).populate(
    'facility',
    'name type slug'
  );

  if (!event) {
    return next(new ErrorResponse('Event not found', 404, 'EVENT_NOT_FOUND'));
  }

  res.status(200).json({
    success: true,
    data: event,
  });
});

/**
 * @desc    Create new event
 * @route   POST /api/v1/events
 * @access  Private (Admin only)
 */
const createEvent = asyncHandler(async (req, res, next) => {
  const event = await Event.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Event created successfully',
    data: event,
  });
});

/**
 * @desc    Update event
 * @route   PUT /api/v1/events/:id
 * @access  Private (Admin only)
 */
const updateEvent = asyncHandler(async (req, res, next) => {
  let event = await Event.findById(req.params.id);

  if (!event) {
    return next(new ErrorResponse('Event not found', 404, 'EVENT_NOT_FOUND'));
  }

  // Update event
  event = await Event.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: 'Event updated successfully',
    data: event,
  });
});

/**
 * @desc    Delete event
 * @route   DELETE /api/v1/events/:id
 * @access  Private (Admin only)
 */
const deleteEvent = asyncHandler(async (req, res, next) => {
  const event = await Event.findById(req.params.id);

  if (!event) {
    return next(new ErrorResponse('Event not found', 404, 'EVENT_NOT_FOUND'));
  }

  await event.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Event deleted successfully',
    data: {},
  });
});

module.exports = {
  getEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent,
};

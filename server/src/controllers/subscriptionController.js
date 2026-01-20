const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');
const { Subscription } = require('../models');

/**
 * @desc    Subscribe to newsletter
 * @route   POST /api/v1/subscriptions
 * @access  Public
 */
const subscribe = asyncHandler(async (req, res, next) => {
  const { email } = req.body;

  // Check if already subscribed
  const existingSubscription = await Subscription.findOne({ email });

  if (existingSubscription) {
    if (existingSubscription.isActive) {
      return next(
        new ErrorResponse(
          'This email is already subscribed',
          400,
          'ALREADY_SUBSCRIBED'
        )
      );
    } else {
      // Reactivate subscription
      existingSubscription.isActive = true;
      await existingSubscription.save();

      return res.status(200).json({
        success: true,
        message: 'Welcome back! Your subscription has been reactivated.',
        data: existingSubscription,
      });
    }
  }

  // Create new subscription
  const subscription = await Subscription.create({ email });

  res.status(201).json({
    success: true,
    message: 'Successfully subscribed to our newsletter!',
    data: subscription,
  });
});

/**
 * @desc    Get all subscriptions (with pagination)
 * @route   GET /api/v1/subscriptions
 * @query   page, limit
 * @access  Private (Admin only)
 */
const getSubscriptions = asyncHandler(async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 50;
  const skip = (page - 1) * limit;

  const [subscriptions, total] = await Promise.all([
    Subscription.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Subscription.countDocuments()
  ]);

  res.status(200).json({
    success: true,
    count: subscriptions.length,
    total,
    page,
    pages: Math.ceil(total / limit),
    data: subscriptions,
  });
});

/**
 * @desc    Delete subscription
 * @route   DELETE /api/v1/subscriptions/:id
 * @access  Private (Admin only)
 */
const deleteSubscription = asyncHandler(async (req, res, next) => {
  const subscription = await Subscription.findById(req.params.id);

  if (!subscription) {
    return next(
      new ErrorResponse('Subscription not found', 404, 'SUBSCRIPTION_NOT_FOUND')
    );
  }

  await subscription.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Subscription deleted successfully',
    data: {},
  });
});

/**
 * @desc    Unsubscribe from newsletter
 * @route   POST /api/v1/subscriptions/unsubscribe
 * @access  Public
 */
const unsubscribe = asyncHandler(async (req, res, next) => {
  const { email } = req.body;

  const subscription = await Subscription.findOne({ email });

  if (!subscription) {
    return next(
      new ErrorResponse('Subscription not found', 404, 'SUBSCRIPTION_NOT_FOUND')
    );
  }

  subscription.isActive = false;
  await subscription.save();

  res.status(200).json({
    success: true,
    message: 'Successfully unsubscribed from our newsletter.',
    data: {},
  });
});

module.exports = {
  subscribe,
  getSubscriptions,
  deleteSubscription,
  unsubscribe,
};

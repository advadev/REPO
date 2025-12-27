const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');
const { Inquiry } = require('../models');

/**
 * @desc    Submit inquiry (contact form)
 * @route   POST /api/v1/inquiries
 * @access  Public
 */
const submitInquiry = asyncHandler(async (req, res, next) => {
  const inquiry = await Inquiry.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Your inquiry has been submitted successfully. We will contact you soon.',
    data: inquiry,
  });
});

/**
 * @desc    Get all inquiries
 * @route   GET /api/v1/inquiries
 * @access  Private (Admin only)
 */
const getInquiries = asyncHandler(async (req, res, next) => {
  const inquiries = await Inquiry.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: inquiries.length,
    data: inquiries,
  });
});

/**
 * @desc    Get single inquiry
 * @route   GET /api/v1/inquiries/:id
 * @access  Private (Admin only)
 */
const getInquiry = asyncHandler(async (req, res, next) => {
  const inquiry = await Inquiry.findById(req.params.id);

  if (!inquiry) {
    return next(
      new ErrorResponse('Inquiry not found', 404, 'INQUIRY_NOT_FOUND')
    );
  }

  // Mark as read
  if (!inquiry.isRead) {
    inquiry.isRead = true;
    await inquiry.save();
  }

  res.status(200).json({
    success: true,
    data: inquiry,
  });
});

/**
 * @desc    Delete inquiry
 * @route   DELETE /api/v1/inquiries/:id
 * @access  Private (Admin only)
 */
const deleteInquiry = asyncHandler(async (req, res, next) => {
  const inquiry = await Inquiry.findById(req.params.id);

  if (!inquiry) {
    return next(
      new ErrorResponse('Inquiry not found', 404, 'INQUIRY_NOT_FOUND')
    );
  }

  await inquiry.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Inquiry deleted successfully',
    data: {},
  });
});

module.exports = {
  submitInquiry,
  getInquiries,
  getInquiry,
  deleteInquiry,
};

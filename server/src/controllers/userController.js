const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');
const { User } = require('../models');

/**
 * @desc    Get all users
 * @route   GET /api/v1/users
 * @access  Private (Admin only)
 */
const getUsers = asyncHandler(async (req, res, next) => {
  const users = await User.find()
    .populate('assignedFacilities', 'name type slug')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: users.length,
    data: users,
  });
});

/**
 * @desc    Get single user
 * @route   GET /api/v1/users/:id
 * @access  Private (Admin only)
 */
const getUser = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id).populate(
    'assignedFacilities',
    'name type slug'
  );

  if (!user) {
    return next(new ErrorResponse('User not found', 404, 'USER_NOT_FOUND'));
  }

  res.status(200).json({
    success: true,
    data: user,
  });
});

/**
 * @desc    Create new user (staff)
 * @route   POST /api/v1/users
 * @access  Private (Admin only)
 */
const createUser = asyncHandler(async (req, res, next) => {
  const { email, password, firstName, lastName, phone, role, assignedFacilities } = req.body;

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return next(
      new ErrorResponse('Email already exists', 400, 'EMAIL_EXISTS')
    );
  }

  // Create user
  const user = await User.create({
    email,
    password,
    firstName,
    lastName,
    phone,
    role: role || 'staff',
    assignedFacilities,
  });

  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: user,
  });
});

/**
 * @desc    Update user
 * @route   PUT /api/v1/users/:id
 * @access  Private (Admin only)
 */
const updateUser = asyncHandler(async (req, res, next) => {
  let user = await User.findById(req.params.id);

  if (!user) {
    return next(new ErrorResponse('User not found', 404, 'USER_NOT_FOUND'));
  }

  // Don't allow updating password through this endpoint
  if (req.body.password) {
    delete req.body.password;
  }

  // Update user
  user = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).populate('assignedFacilities', 'name type slug');

  res.status(200).json({
    success: true,
    message: 'User updated successfully',
    data: user,
  });
});

/**
 * @desc    Delete user
 * @route   DELETE /api/v1/users/:id
 * @access  Private (Admin only)
 */
const deleteUser = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return next(new ErrorResponse('User not found', 404, 'USER_NOT_FOUND'));
  }

  // Prevent deleting yourself
  if (user._id.toString() === req.user._id.toString()) {
    return next(
      new ErrorResponse('You cannot delete yourself', 400, 'CANNOT_DELETE_SELF')
    );
  }

  await user.deleteOne();

  res.status(200).json({
    success: true,
    message: 'User deleted successfully',
    data: {},
  });
});

module.exports = {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
};

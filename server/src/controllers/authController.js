const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');
const { sendTokenResponse, verifyRefreshToken, generateTokens } = require('../utils/generateToken');
const { User } = require('../models');

/**
 * @desc    Login user
 * @route   POST /api/v1/auth/login
 * @access  Public
 */
const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  // Validate email and password
  if (!email || !password) {
    return next(
      new ErrorResponse(
        'Please provide email and password',
        400,
        'MISSING_CREDENTIALS'
      )
    );
  }

  // Find user and include password for comparison
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    return next(
      new ErrorResponse('Invalid credentials', 401, 'INVALID_CREDENTIALS')
    );
  }

  // Check password
  const isMatch = await user.comparePassword(password);

  if (!isMatch) {
    return next(
      new ErrorResponse('Invalid credentials', 401, 'INVALID_CREDENTIALS')
    );
  }

  // Check if account is active
  if (!user.isActive) {
    return next(
      new ErrorResponse(
        'Your account has been deactivated. Please contact support.',
        403,
        'ACCOUNT_DEACTIVATED'
      )
    );
  }

  // Update last login
  user.lastLogin = Date.now();
  await user.save();

  // Send token response
  sendTokenResponse(user, 200, res, 'Login successful');
});

/**
 * @desc    Logout user
 * @route   POST /api/v1/auth/logout
 * @access  Private
 */
const logout = asyncHandler(async (req, res, next) => {
  // Clear cookies
  res.cookie('accessToken', 'none', {
    expires: new Date(Date.now() + 1 * 1000),
    httpOnly: true,
  });

  res.cookie('refreshToken', 'none', {
    expires: new Date(Date.now() + 1 * 1000),
    httpOnly: true,
  });

  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
});

/**
 * @desc    Get current logged in user
 * @route   GET /api/v1/auth/me
 * @access  Private
 */
const getMe = asyncHandler(async (req, res, next) => {
  // Populate assignedFacilities for staff
  const user = await User.findById(req.user._id).populate(
    'assignedFacilities',
    'name type slug'
  );

  res.status(200).json({
    success: true,
    data: user,
  });
});

/**
 * @desc    Update user profile
 * @route   PUT /api/v1/auth/update-profile
 * @access  Private
 */
const updateProfile = asyncHandler(async (req, res, next) => {
  const fieldsToUpdate = {
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    phone: req.body.phone,
  };

  // Remove undefined fields
  Object.keys(fieldsToUpdate).forEach(
    (key) => fieldsToUpdate[key] === undefined && delete fieldsToUpdate[key]
  );

  const user = await User.findByIdAndUpdate(req.user._id, fieldsToUpdate, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    data: user,
  });
});

/**
 * @desc    Change password
 * @route   PUT /api/v1/auth/change-password
 * @access  Private
 */
const changePassword = asyncHandler(async (req, res, next) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return next(
      new ErrorResponse(
        'Please provide current and new password',
        400,
        'MISSING_PASSWORDS'
      )
    );
  }

  // Get user with password
  const user = await User.findById(req.user._id).select('+password');

  // Check current password
  const isMatch = await user.comparePassword(currentPassword);

  if (!isMatch) {
    return next(
      new ErrorResponse('Current password is incorrect', 401, 'WRONG_PASSWORD')
    );
  }

  // Update password
  user.password = newPassword;
  await user.save();

  sendTokenResponse(user, 200, res, 'Password changed successfully');
});

/**
 * @desc    Register a new guest user
 * @route   POST /api/v1/auth/signup
 * @access  Public
 *
 * SECURITY NOTES:
 * - Role is ALWAYS set to 'guest' server-side (never from request)
 * - Request body is strictly validated via Zod schema
 * - Email is normalized (lowercase, trimmed)
 * - Password is hashed via mongoose pre-save hook
 * - Rate limited at route level to prevent brute force
 */
const signup = asyncHandler(async (req, res, next) => {
  // IMPORTANT: Only use validated fields from request body
  // The Zod schema strips any extra fields (like 'role', 'isActive', 'isAdmin')
  const { email, password, firstName, lastName, phone } = req.body;

  // Check if user already exists
  const existingUser = await User.findOne({ email: email.toLowerCase() });

  if (existingUser) {
    return next(
      new ErrorResponse(
        'An account with this email already exists',
        409,
        'EMAIL_EXISTS'
      )
    );
  }

  // Create user with ONLY safe fields
  // Role is explicitly set to 'guest' - NEVER from request body
  const user = await User.create({
    email: email.toLowerCase(),
    password,
    firstName,
    lastName,
    phone: phone || undefined,
    role: 'guest',      // ALWAYS guest - cannot be overridden
    isActive: true,     // ALWAYS true for new signups
    // assignedFacilities is intentionally NOT set (only for staff)
  });

  // Log signup for monitoring
  console.log(`📝 New user signup: ${email} (${user._id})`);

  // Send token response (auto-login after signup)
  sendTokenResponse(user, 201, res, 'Account created successfully');
});

/**
 * @desc    Refresh access token
 * @route   POST /api/v1/auth/refresh
 * @access  Public
 */
const refreshToken = asyncHandler(async (req, res, next) => {
  let token;

  // Check for refresh token in request body
  if (req.body.refreshToken) {
    token = req.body.refreshToken;
  }
  // Check for refresh token in cookies
  else if (req.cookies.refreshToken) {
    token = req.cookies.refreshToken;
  }
  // Check for refresh token in Authorization header
  else if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(
      new ErrorResponse(
        'Refresh token not provided',
        401,
        'NO_REFRESH_TOKEN'
      )
    );
  }

  try {
    // Verify refresh token
    const decoded = verifyRefreshToken(token);

    // Get user
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return next(
        new ErrorResponse('User not found', 404, 'USER_NOT_FOUND')
      );
    }

    // Check if user is active
    if (!user.isActive) {
      return next(
        new ErrorResponse(
          'Your account has been deactivated. Please contact support.',
          403,
          'ACCOUNT_DEACTIVATED'
        )
      );
    }

    // Generate new tokens
    const { accessToken, refreshToken: newRefreshToken } = generateTokens(user._id);

    // Cookie options
    const accessCookieOptions = {
      expires: new Date(Date.now() + 15 * 60 * 1000), // 15 minutes
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
    };

    const refreshCookieOptions = {
      expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
    };

    // Remove password from output
    const userObj = user.toJSON();

    res
      .status(200)
      .cookie('accessToken', accessToken, accessCookieOptions)
      .cookie('refreshToken', newRefreshToken, refreshCookieOptions)
      .json({
        success: true,
        message: 'Token refreshed successfully',
        data: {
          accessToken,
          refreshToken: newRefreshToken,
          user: userObj,
        },
      });
  } catch (error) {
    return next(
      new ErrorResponse(
        'Invalid or expired refresh token',
        401,
        'INVALID_REFRESH_TOKEN'
      )
    );
  }
});

module.exports = {
  signup,
  login,
  logout,
  getMe,
  updateProfile,
  changePassword,
  refreshToken,
};

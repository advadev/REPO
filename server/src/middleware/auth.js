const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');
const { verifyAccessToken } = require('../utils/generateToken');
const { User } = require('../models');

/**
 * Protect Routes - Verify JWT Token
 * Extracts token from Authorization header or cookies
 * Verifies token and attaches user to request object
 */
const protect = asyncHandler(async (req, res, next) => {
  let token;

  // Check for token in Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }
  // Check for token in cookies
  else if (req.cookies.accessToken) {
    token = req.cookies.accessToken;
  }

  // Make sure token exists
  if (!token) {
    return next(
      new ErrorResponse(
        'Not authorized to access this route',
        401,
        'NO_TOKEN'
      )
    );
  }

  try {
    // Verify token
    const decoded = verifyAccessToken(token);

    // Get user from token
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

    // Attach user to request
    req.user = user;
    next();
  } catch (error) {
    return next(
      new ErrorResponse(
        'Not authorized to access this route',
        401,
        'INVALID_TOKEN'
      )
    );
  }
});

/**
 * Authorize Roles
 * Checks if authenticated user has required role(s)
 * @param  {...string} roles - Allowed roles (admin, staff, guest)
 *
 * Usage examples:
 * - authorize('admin')           - Only admins
 * - authorize('admin', 'staff')  - Admins and staff
 * - authorize('admin', 'staff', 'guest') - All authenticated users
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(
        new ErrorResponse(
          'Not authorized to access this route',
          401,
          'NO_USER'
        )
      );
    }

    if (!roles.includes(req.user.role)) {
      return next(
        new ErrorResponse(
          `User role '${req.user.role}' is not authorized to access this route`,
          403,
          'INSUFFICIENT_PERMISSIONS'
        )
      );
    }

    next();
  };
};

module.exports = {
  protect,
  authorize,
};

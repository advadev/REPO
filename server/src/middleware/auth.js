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
 * @param  {...string} roles - Allowed roles (admin, staff)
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

/**
 * Check if user is staff assigned to specific facility
 * For staff: can only access their assigned facility
 * For admin: can access all facilities
 */
const checkFacilityAccess = asyncHandler(async (req, res, next) => {
  if (!req.user) {
    return next(
      new ErrorResponse(
        'Not authorized to access this route',
        401,
        'NO_USER'
      )
    );
  }

  // Admin has access to all facilities
  if (req.user.role === 'admin') {
    return next();
  }

  // Get facility ID from params or body
  const facilityId = req.params.facilityId || req.params.id || req.body.facility;

  // Staff must have an assigned facility
  if (!req.user.assignedFacility) {
    return next(
      new ErrorResponse(
        'You are not assigned to any facility',
        403,
        'NO_FACILITY_ASSIGNED'
      )
    );
  }

  // Check if facility matches assigned facility
  if (req.user.assignedFacility.toString() !== facilityId) {
    return next(
      new ErrorResponse(
        'You can only access your assigned facility',
        403,
        'FACILITY_ACCESS_DENIED'
      )
    );
  }

  next();
});

module.exports = {
  protect,
  authorize,
  checkFacilityAccess,
};

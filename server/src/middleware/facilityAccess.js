const ErrorResponse = require('../utils/ErrorResponse');

/**
 * Middleware to check if user has access to a facility
 * For admin: always allow
 * For staff: check if facility is in their assignedFacilities
 *
 * Usage:
 * - Put this after protect middleware
 * - Expects facilityId in req.body, req.params, or req.query
 */
exports.checkFacilityAccess = (facilityParamName = 'facility') => {
  return (req, res, next) => {
    // Admin users have access to all facilities
    if (req.user.role === 'admin') {
      return next();
    }

    // Get facility ID from various sources
    const facilityId =
      req.body[facilityParamName] ||
      req.params[facilityParamName] ||
      req.query[facilityParamName];

    if (!facilityId) {
      return next(
        new ErrorResponse(`Facility ID is required`, 400)
      );
    }

    // Check if staff user has access to this facility
    if (!req.user.hasAccessToFacility(facilityId)) {
      return next(
        new ErrorResponse(
          `You do not have access to this facility`,
          403
        )
      );
    }

    next();
  };
};

/**
 * Middleware to filter data by assigned facilities
 * Adds facilityFilter to req for use in queries
 *
 * Usage:
 * - Put this after protect middleware
 * - Use req.facilityFilter in your queries
 */
exports.applyFacilityFilter = (req, res, next) => {
  // Admin: no filter (can see all facilities)
  if (req.user.role === 'admin') {
    req.facilityFilter = {};
    return next();
  }

  // Staff: filter by assigned facilities
  if (!req.user.assignedFacilities || req.user.assignedFacilities.length === 0) {
    // No assigned facilities - return empty filter that matches nothing
    req.facilityFilter = { facility: { $in: [] } };
  } else {
    // Filter by assigned facilities
    req.facilityFilter = { facility: { $in: req.user.assignedFacilities } };
  }

  next();
};

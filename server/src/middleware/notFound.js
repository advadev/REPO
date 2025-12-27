const ErrorResponse = require('../utils/ErrorResponse');

/**
 * Not Found Middleware
 * Handles 404 errors for routes that don't exist
 */
const notFound = (req, res, next) => {
  const error = new ErrorResponse(
    `Route ${req.originalUrl} not found`,
    404,
    'ROUTE_NOT_FOUND'
  );
  next(error);
};

module.exports = notFound;

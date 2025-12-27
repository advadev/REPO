/**
 * Custom Error Response class
 * Extends the native Error class with status code
 */
class ErrorResponse extends Error {
  constructor(message, statusCode, code) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;

    // Maintains proper stack trace for where error was thrown
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = ErrorResponse;

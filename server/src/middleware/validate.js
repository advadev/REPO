const { z } = require('zod');
const ErrorResponse = require('../utils/ErrorResponse');

/**
 * Validation Middleware Factory
 * Creates middleware that validates request body/query/params against a Zod schema
 *
 * @param {z.ZodSchema} schema - Zod schema to validate against
 * @param {string} source - 'body' | 'query' | 'params' (default: 'body')
 */
const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    try {
      const dataToValidate = req[source];

      // Parse and validate the data
      const validatedData = schema.parse(dataToValidate);

      // Replace the original data with validated (and potentially transformed) data
      req[source] = validatedData;

      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        // Format Zod errors into a readable message
        const errorMessages = error.errors.map((err) => {
          const path = err.path.join('.');
          return path ? `${path}: ${err.message}` : err.message;
        });

        return next(
          new ErrorResponse(
            `Validation failed: ${errorMessages.join(', ')}`,
            400,
            'VALIDATION_ERROR'
          )
        );
      }

      // If not a Zod error, pass it along
      next(error);
    }
  };
};

module.exports = validate;

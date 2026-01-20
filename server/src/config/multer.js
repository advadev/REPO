const multer = require('multer');
const ErrorResponse = require('../utils/ErrorResponse');

// Configure multer for memory storage (we'll upload to Cloudinary)
const storage = multer.memoryStorage();

// File filter - only images
const fileFilter = (req, file, cb) => {
  // Supported image formats
  const supportedFormats = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/heic', 'image/heif'];

  if (supportedFormats.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new ErrorResponse(
        `Invalid file type: ${file.mimetype}. Only JPEG, PNG, GIF, WEBP, and HEIC are allowed.`,
        400,
        'INVALID_FILE_TYPE'
      ),
      false
    );
  }
};

// Multer upload configuration
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB max file size (increased from 5MB)
    files: 10, // Max 10 files at once
  },
});

// Custom error handler for multer
upload.handleError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    // Multer-specific errors
    if (err.code === 'LIMIT_FILE_SIZE') {
      return next(
        new ErrorResponse(
          'File size too large. Maximum size is 10MB',
          400,
          'FILE_TOO_LARGE'
        )
      );
    }
    if (err.code === 'LIMIT_FILE_COUNT') {
      return next(
        new ErrorResponse(
          'Too many files. Maximum is 10 files',
          400,
          'TOO_MANY_FILES'
        )
      );
    }
    if (err.code === 'LIMIT_UNEXPECTED_FILE') {
      return next(
        new ErrorResponse(
          'Unexpected field name in upload',
          400,
          'UNEXPECTED_FIELD'
        )
      );
    }
  }

  // Pass other errors to next middleware
  next(err);
};

module.exports = upload;

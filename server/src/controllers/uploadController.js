const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');
const cloudinary = require('../config/cloudinary');

/**
 * Validate Cloudinary configuration
 */
const validateCloudinaryConfig = () => {
  const { cloud_name, api_key, api_secret } = cloudinary.config();

  if (!cloud_name || !api_key || !api_secret) {
    throw new ErrorResponse(
      'Cloudinary is not properly configured. Check environment variables.',
      500,
      'CLOUDINARY_NOT_CONFIGURED'
    );
  }
};

/**
 * Validate image file
 * Optimized for 512MB server - 3MB max file size
 */
const validateImageFile = (file) => {
  // Check file exists
  if (!file) {
    throw new ErrorResponse('Please upload an image', 400, 'NO_FILE');
  }

  // Check file size (3MB limit - matched with multer config)
  const maxSize = 3 * 1024 * 1024; // 3MB for low-memory server
  if (file.size > maxSize) {
    throw new ErrorResponse(
      `File size too large. Maximum size is ${maxSize / 1024 / 1024}MB`,
      400,
      'FILE_TOO_LARGE'
    );
  }

  // Check file type
  if (!file.mimetype.startsWith('image/')) {
    throw new ErrorResponse(
      'Invalid file type. Only images are allowed',
      400,
      'INVALID_FILE_TYPE'
    );
  }

  // Check supported formats
  const supportedFormats = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/heic', 'image/heif'];
  if (!supportedFormats.includes(file.mimetype)) {
    throw new ErrorResponse(
      'Unsupported image format. Supported: JPEG, PNG, GIF, WEBP, HEIC',
      400,
      'UNSUPPORTED_FORMAT'
    );
  }
};

/**
 * Upload single file to Cloudinary
 * Returns promise with upload result
 */
const uploadToCloudinary = (file, folder) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'image',
        transformation: [
          { width: 1920, height: 1080, crop: 'limit' },
          { quality: 'auto:good' },
          { fetch_format: 'auto' },
        ],
        use_filename: true,
        unique_filename: true,
      },
      (error, result) => {
        // Clear buffer reference to help GC
        file.buffer = null;

        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );

    uploadStream.end(file.buffer);
  });
};

/**
 * @desc    Upload single image
 * @route   POST /api/v1/upload/image
 * @access  Private (Admin/Staff)
 */
const uploadImage = asyncHandler(async (req, res, next) => {
  // Validate Cloudinary config
  validateCloudinaryConfig();

  // Validate file
  validateImageFile(req.file);

  // Get optional folder from request body
  const folder = req.body.folder || 'afc';

  console.log(`📤 Uploading image: ${req.file.originalname} (${(req.file.size / 1024).toFixed(2)} KB)`);

  try {
    // Upload to Cloudinary
    const result = await uploadToCloudinary(req.file, folder);
    console.log(`✅ Image uploaded: ${result.public_id}`);

    // Add f_auto,q_auto to the URL for automatic optimization
    let optimizedUrl = result.secure_url;
    if (optimizedUrl.includes('/upload/') && !optimizedUrl.includes('/upload/f_auto')) {
      optimizedUrl = optimizedUrl.replace('/upload/', '/upload/f_auto,q_auto/');
    }

    res.status(200).json({
      success: true,
      message: 'Image uploaded successfully',
      data: {
        url: optimizedUrl,
        publicId: result.public_id,
        width: result.width,
        height: result.height,
        format: result.format,
        size: result.bytes,
        folder: folder,
      },
    });
  } catch (error) {
    console.error('❌ Cloudinary upload error:', error);
    // Clear buffer to free memory
    req.file.buffer = null;
    return next(new ErrorResponse(
      error.message || 'Failed to upload image to Cloudinary',
      500,
      'CLOUDINARY_UPLOAD_ERROR'
    ));
  }
});

/**
 * @desc    Upload multiple images
 * @route   POST /api/v1/upload/images
 * @access  Private (Admin/Staff)
 *
 * OPTIMIZED: Uploads sequentially to prevent memory spikes on 512MB server
 */
const uploadImages = asyncHandler(async (req, res, next) => {
  // Validate Cloudinary config
  validateCloudinaryConfig();

  // Check if files exist
  if (!req.files || req.files.length === 0) {
    return next(new ErrorResponse('Please upload images', 400, 'NO_FILES'));
  }

  // Limit to 5 files max for 512MB server
  if (req.files.length > 5) {
    // Clear all buffers to free memory
    req.files.forEach(file => { file.buffer = null; });
    return next(new ErrorResponse('Maximum 5 images allowed per upload', 400, 'TOO_MANY_FILES'));
  }

  // Validate each file first
  for (let i = 0; i < req.files.length; i++) {
    try {
      validateImageFile(req.files[i]);
    } catch (error) {
      // Clear all buffers on validation error
      req.files.forEach(file => { file.buffer = null; });
      return next(new ErrorResponse(
        `File ${i + 1} (${req.files[i].originalname}): ${error.message}`,
        400,
        error.code || 'VALIDATION_ERROR'
      ));
    }
  }

  // Get optional folder from request body
  const folder = req.body.folder || 'afc';
  const results = [];

  console.log(`📤 Uploading ${req.files.length} images to folder: ${folder}`);

  // Upload SEQUENTIALLY to prevent memory spikes (not Promise.all)
  for (let i = 0; i < req.files.length; i++) {
    const file = req.files[i];
    console.log(`   ${i + 1}/${req.files.length}. ${file.originalname} (${(file.size / 1024).toFixed(2)} KB)`);

    try {
      const result = await uploadToCloudinary(file, folder);
      console.log(`   ✅ Success: ${result.public_id}`);

      // Add f_auto,q_auto to the URL for automatic optimization
      let optimizedUrl = result.secure_url;
      if (optimizedUrl.includes('/upload/') && !optimizedUrl.includes('/upload/f_auto')) {
        optimizedUrl = optimizedUrl.replace('/upload/', '/upload/f_auto,q_auto/');
      }

      results.push({
        url: optimizedUrl,
        publicId: result.public_id,
        width: result.width,
        height: result.height,
        format: result.format,
        size: result.bytes,
        originalName: file.originalname,
      });
    } catch (error) {
      console.error(`   ❌ Failed: ${file.originalname}`, error.message);

      // Clear remaining buffers to free memory
      for (let j = i; j < req.files.length; j++) {
        req.files[j].buffer = null;
      }

      // Return partial success if some images uploaded
      if (results.length > 0) {
        return res.status(207).json({
          success: false,
          message: `Uploaded ${results.length} of ${req.files.length} images. Failed: ${file.originalname}`,
          error: error.message,
          count: results.length,
          data: results,
        });
      }

      return next(new ErrorResponse(
        `Failed to upload ${file.originalname}: ${error.message}`,
        500,
        'CLOUDINARY_UPLOAD_ERROR'
      ));
    }
  }

  console.log(`✅ All ${results.length} images uploaded successfully`);

  res.status(200).json({
    success: true,
    message: `${results.length} ${results.length === 1 ? 'image' : 'images'} uploaded successfully`,
    count: results.length,
    data: results,
  });
});

/**
 * @desc    Delete image from Cloudinary
 * @route   DELETE /api/v1/upload/:publicId
 * @access  Private (Admin only)
 */
const deleteImage = asyncHandler(async (req, res, next) => {
  // Validate Cloudinary config
  validateCloudinaryConfig();

  // Get publicId from params (URL encoded)
  const publicId = decodeURIComponent(req.params.publicId);

  if (!publicId) {
    return next(
      new ErrorResponse('Please provide publicId', 400, 'NO_PUBLIC_ID')
    );
  }

  console.log(`🗑️  Deleting image: ${publicId}`);

  try {
    // Delete from Cloudinary
    const result = await cloudinary.uploader.destroy(publicId);

    if (result.result === 'ok') {
      console.log(`✅ Image deleted: ${publicId}`);
      res.status(200).json({
        success: true,
        message: 'Image deleted successfully',
        data: {
          publicId,
          result: result.result,
        },
      });
    } else if (result.result === 'not found') {
      console.log(`⚠️  Image not found: ${publicId}`);
      return next(
        new ErrorResponse(
          'Image not found in Cloudinary',
          404,
          'IMAGE_NOT_FOUND'
        )
      );
    } else {
      console.error(`❌ Failed to delete: ${publicId}`, result);
      return next(
        new ErrorResponse(
          `Failed to delete image: ${result.result}`,
          500,
          'DELETE_FAILED'
        )
      );
    }
  } catch (error) {
    console.error('❌ Cloudinary delete error:', error);
    return next(
      new ErrorResponse(
        error.message || 'Failed to delete image from Cloudinary',
        500,
        'CLOUDINARY_DELETE_ERROR'
      )
    );
  }
});

module.exports = {
  uploadImage,
  uploadImages,
  deleteImage,
};

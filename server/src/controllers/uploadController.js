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
 */
const validateImageFile = (file) => {
  // Check file exists
  if (!file) {
    throw new ErrorResponse('Please upload an image', 400, 'NO_FILE');
  }

  // Check file size (5MB limit)
  const maxSize = 5 * 1024 * 1024; // 5MB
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

  // Upload to Cloudinary using buffer
  const result = await new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder, // Cloudinary folder
        resource_type: 'image',
        transformation: [
          { width: 1920, height: 1080, crop: 'limit' }, // Max dimensions (Full HD)
          { quality: 'auto:good' }, // Auto quality with good baseline
          { fetch_format: 'auto' }, // Auto format (webp, etc.)
        ],
        // Generate unique filename
        use_filename: true,
        unique_filename: true,
      },
      (error, result) => {
        if (error) {
          console.error('❌ Cloudinary upload error:', error);
          reject(new ErrorResponse(
            error.message || 'Failed to upload image to Cloudinary',
            500,
            'CLOUDINARY_UPLOAD_ERROR'
          ));
        } else {
          console.log(`✅ Image uploaded: ${result.public_id}`);
          resolve(result);
        }
      }
    );

    uploadStream.end(req.file.buffer);
  });

  // Add f_auto,q_auto to the URL for automatic optimization
  let optimizedUrl = result.secure_url;
  if (optimizedUrl.includes('/upload/')) {
    // Check if URL already has transformations
    if (!optimizedUrl.includes('/upload/f_auto') || !optimizedUrl.includes('q_auto')) {
      // Add f_auto,q_auto transformations
      optimizedUrl = optimizedUrl.replace('/upload/', '/upload/f_auto,q_auto/');
    }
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
});

/**
 * @desc    Upload multiple images
 * @route   POST /api/v1/upload/images
 * @access  Private (Admin/Staff)
 */
const uploadImages = asyncHandler(async (req, res, next) => {
  // Validate Cloudinary config
  validateCloudinaryConfig();

  // Check if files exist
  if (!req.files || req.files.length === 0) {
    return next(new ErrorResponse('Please upload images', 400, 'NO_FILES'));
  }

  // Validate each file
  req.files.forEach((file, index) => {
    try {
      validateImageFile(file);
    } catch (error) {
      throw new ErrorResponse(
        `File ${index + 1} (${file.originalname}): ${error.message}`,
        400,
        error.code
      );
    }
  });

  // Get optional folder from request body
  const folder = req.body.folder || 'afc';

  console.log(`📤 Uploading ${req.files.length} images to folder: ${folder}`);

  // Upload all images to Cloudinary
  const uploadPromises = req.files.map((file, index) => {
    return new Promise((resolve, reject) => {
      console.log(`   ${index + 1}. ${file.originalname} (${(file.size / 1024).toFixed(2)} KB)`);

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
          if (error) {
            console.error(`   ❌ Failed: ${file.originalname}`, error.message);
            reject(new ErrorResponse(
              `Failed to upload ${file.originalname}: ${error.message}`,
              500,
              'CLOUDINARY_UPLOAD_ERROR'
            ));
          } else {
            console.log(`   ✅ Success: ${result.public_id}`);
            
            // Add f_auto,q_auto to the URL for automatic optimization
            let optimizedUrl = result.secure_url;
            if (optimizedUrl.includes('/upload/')) {
              // Check if URL already has transformations
              if (!optimizedUrl.includes('/upload/f_auto') || !optimizedUrl.includes('q_auto')) {
                // Add f_auto,q_auto transformations
                optimizedUrl = optimizedUrl.replace('/upload/', '/upload/f_auto,q_auto/');
              }
            }
            
            resolve({
              url: optimizedUrl,
              publicId: result.public_id,
              width: result.width,
              height: result.height,
              format: result.format,
              size: result.bytes,
              originalName: file.originalname,
            });
          }
        }
      );

      uploadStream.end(file.buffer);
    });
  });

  // Upload all images (will fail if any single upload fails)
  const results = await Promise.all(uploadPromises);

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

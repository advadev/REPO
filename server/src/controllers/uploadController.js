const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');
const cloudinary = require('../config/cloudinary');

/**
 * @desc    Upload single image
 * @route   POST /api/v1/upload/image
 * @access  Private (Admin/Staff)
 */
const uploadImage = asyncHandler(async (req, res, next) => {
  if (!req.file) {
    return next(new ErrorResponse('Please upload an image', 400, 'NO_FILE'));
  }

  // Upload to Cloudinary using buffer
  const result = await new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: 'afc', // Cloudinary folder
        resource_type: 'image',
        transformation: [
          { width: 1200, height: 800, crop: 'limit' }, // Max dimensions
          { quality: 'auto' }, // Auto quality
          { fetch_format: 'auto' }, // Auto format (webp, etc.)
        ],
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );

    uploadStream.end(req.file.buffer);
  });

  res.status(200).json({
    success: true,
    message: 'Image uploaded successfully',
    data: {
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height,
      format: result.format,
    },
  });
});

/**
 * @desc    Upload multiple images
 * @route   POST /api/v1/upload/images
 * @access  Private (Admin/Staff)
 */
const uploadImages = asyncHandler(async (req, res, next) => {
  if (!req.files || req.files.length === 0) {
    return next(new ErrorResponse('Please upload images', 400, 'NO_FILES'));
  }

  // Upload all images to Cloudinary
  const uploadPromises = req.files.map((file) => {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: 'afc',
          resource_type: 'image',
          transformation: [
            { width: 1200, height: 800, crop: 'limit' },
            { quality: 'auto' },
            { fetch_format: 'auto' },
          ],
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve({
              url: result.secure_url,
              publicId: result.public_id,
              width: result.width,
              height: result.height,
              format: result.format,
            });
          }
        }
      );

      uploadStream.end(file.buffer);
    });
  });

  const results = await Promise.all(uploadPromises);

  res.status(200).json({
    success: true,
    message: `${results.length} images uploaded successfully`,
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
  const { publicId } = req.params;

  if (!publicId) {
    return next(
      new ErrorResponse('Please provide publicId', 400, 'NO_PUBLIC_ID')
    );
  }

  // Delete from Cloudinary
  await cloudinary.uploader.destroy(publicId);

  res.status(200).json({
    success: true,
    message: 'Image deleted successfully',
    data: {},
  });
});

module.exports = {
  uploadImage,
  uploadImages,
  deleteImage,
};

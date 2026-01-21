/**
 * Image Utilities
 * Helper functions for image optimization and transformations
 */

/**
 * Ensure f_auto,q_auto is always present in Cloudinary URLs
 * This function adds f_auto,q_auto if not already present
 */
export function ensureAutoOptimization(url: string): string {
  if (!url || !url.includes('cloudinary.com')) {
    return url; // Return original URL if not a Cloudinary URL
  }

  // Check if URL already has transformations
  const uploadMatch = url.match(/\/upload\/([^/]+)\//);
  
  if (uploadMatch) {
    // URL already has transformations
    const existingTransformations = uploadMatch[1];
    
    // Check if f_auto and q_auto are already present
    const hasFAuto = existingTransformations.includes('f_auto');
    const hasQAuto = existingTransformations.includes('q_auto');
    
    if (hasFAuto && hasQAuto) {
      // Already optimized, return as is
      return url;
    }
    
    // Add missing transformations
    const newTransformations: string[] = [];
    if (!hasQAuto) newTransformations.push('q_auto');
    if (!hasFAuto) newTransformations.push('f_auto');
    
    // Insert at the beginning of transformations
    const updatedTransformations = `${newTransformations.join(',')},${existingTransformations}`;
    return url.replace(`/upload/${existingTransformations}/`, `/upload/${updatedTransformations}/`);
  } else {
    // No transformations, add f_auto,q_auto
    return url.replace('/upload/', '/upload/f_auto,q_auto/');
  }
}

/**
 * Get optimized Cloudinary URL with transformations
 */
export function getOptimizedImageUrl(
  url: string,
  options: {
    width?: number;
    height?: number;
    quality?: 'auto' | 'auto:best' | 'auto:good' | 'auto:eco' | 'auto:low' | number;
    format?: 'auto' | 'jpg' | 'png' | 'webp' | 'avif';
    crop?: 'fill' | 'fit' | 'scale' | 'crop' | 'thumb' | 'limit' | 'pad';
    gravity?: 'auto' | 'face' | 'faces' | 'center' | 'north' | 'south' | 'east' | 'west';
    effect?: string;
  } = {}
): string {
  if (!url || !url.includes('cloudinary.com')) {
    return url; // Return original URL if not a Cloudinary URL
  }

  const {
    width,
    height,
    quality = 'auto',
    format = 'auto',
    crop = 'fill',
    gravity,
    effect,
  } = options;

  // Build transformation string - always start with f_auto,q_auto
  const transformations: string[] = ['f_auto', 'q_auto'];

  // Dimensions
  if (width || height) {
    transformations.push(`c_${crop}`);
    if (width) transformations.push(`w_${width}`);
    if (height) transformations.push(`h_${height}`);
  }

  // Add user-specified quality/format overrides (these will take precedence)
  // Note: In Cloudinary, later parameters override earlier ones
  if (quality !== 'auto') {
    transformations.push(`q_${quality}`);
  }
  if (format !== 'auto') {
    transformations.push(`f_${format}`);
  }

  // Gravity (for cropping)
  if (gravity) {
    transformations.push(`g_${gravity}`);
  }

  // Effects
  if (effect) {
    transformations.push(`e_${effect}`);
  }

  // Insert transformations into URL
  const transformationString = transformations.join(',');
  return url.replace('/upload/', `/upload/${transformationString}/`);
}

/**
 * Get responsive image URLs for different screen sizes
 */
export function getResponsiveImageUrls(url: string): {
  mobile: string;
  tablet: string;
  desktop: string;
  large: string;
} {
  return {
    mobile: getOptimizedImageUrl(url, { width: 640, quality: 'auto:good' }),
    tablet: getOptimizedImageUrl(url, { width: 1024, quality: 'auto:good' }),
    desktop: getOptimizedImageUrl(url, { width: 1920, quality: 'auto:good' }),
    large: getOptimizedImageUrl(url, { width: 2560, quality: 'auto:best' }),
  };
}

/**
 * Get thumbnail URL
 */
export function getThumbnailUrl(
  url: string,
  size: number = 200,
  options: {
    crop?: 'fill' | 'fit' | 'thumb';
    gravity?: 'auto' | 'face' | 'center';
  } = {}
): string {
  const { crop = 'thumb', gravity = 'auto' } = options;

  return getOptimizedImageUrl(url, {
    width: size,
    height: size,
    crop,
    gravity,
    quality: 'auto:good',
    format: 'auto',
  });
}

/**
 * Get hero image URL (optimized for large banners)
 */
export function getHeroImageUrl(url: string, width: number = 1920): string {
  return getOptimizedImageUrl(url, {
    width,
    height: Math.round(width / 2.4), // 2.4:1 aspect ratio
    crop: 'fill',
    gravity: 'auto',
    quality: 'auto:best',
    format: 'auto',
  });
}

/**
 * Get card image URL (optimized for card components)
 */
export function getCardImageUrl(url: string, size: 'small' | 'medium' | 'large' = 'medium'): string {
  const sizes = {
    small: { width: 300, height: 200 },
    medium: { width: 600, height: 400 },
    large: { width: 900, height: 600 },
  };

  const { width, height } = sizes[size];

  return getOptimizedImageUrl(url, {
    width,
    height,
    crop: 'fill',
    gravity: 'auto',
    quality: 'auto:good',
    format: 'auto',
  });
}

/**
 * Get blurred placeholder URL (for lazy loading)
 */
export function getPlaceholderUrl(url: string): string {
  return getOptimizedImageUrl(url, {
    width: 40,
    quality: 'auto:low',
    effect: 'blur:1000',
  });
}

/**
 * Extract public ID from Cloudinary URL
 */
export function extractPublicId(url: string): string | null {
  if (!url || !url.includes('cloudinary.com')) {
    return null;
  }

  // Extract public ID from URL
  // Format: https://res.cloudinary.com/{cloud_name}/image/upload/v{version}/{public_id}.{format}
  const match = url.match(/\/upload\/(?:v\d+\/)?(.+)\.\w+$/);
  return match ? match[1] : null;
}

/**
 * Validate image file before upload
 */
export function validateImageFile(file: File): {
  valid: boolean;
  error?: string;
} {
  // Check file exists
  if (!file) {
    return { valid: false, error: 'No file provided' };
  }

  // Check file type
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/heic', 'image/heif'];
  if (!validTypes.includes(file.type)) {
    return {
      valid: false,
      error: `Invalid file type: ${file.type}. Only JPEG, PNG, GIF, WEBP, and HEIC are allowed.`,
    };
  }

  // Check file size (3MB max - optimized for 512MB server)
  const maxSize = 3 * 1024 * 1024; // 3MB
  if (file.size > maxSize) {
    return {
      valid: false,
      error: `File size too large: ${(file.size / 1024 / 1024).toFixed(2)}MB. Maximum is 3MB.`,
    };
  }

  return { valid: true };
}

/**
 * Format file size for display
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Get image dimensions from URL (requires loading the image)
 */
export function getImageDimensions(url: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
    };
    img.onerror = () => {
      reject(new Error('Failed to load image'));
    };
    img.src = url;
  });
}

/**
 * Compress image on client-side before upload (using canvas)
 */
export function compressImage(
  file: File,
  options: {
    maxWidth?: number;
    maxHeight?: number;
    quality?: number;
    format?: 'image/jpeg' | 'image/png' | 'image/webp';
  } = {}
): Promise<Blob> {
  const {
    maxWidth = 1920,
    maxHeight = 1080,
    quality = 0.9,
    format = 'image/jpeg',
  } = options;

  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();

      img.onload = () => {
        // Calculate new dimensions
        let { width, height } = img;

        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }

        if (height > maxHeight) {
          width = (width * maxHeight) / height;
          height = maxHeight;
        }

        // Create canvas
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to get canvas context'));
          return;
        }

        // Draw image
        ctx.drawImage(img, 0, 0, width, height);

        // Convert to blob
        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(blob);
            } else {
              reject(new Error('Failed to compress image'));
            }
          },
          format,
          quality
        );
      };

      img.onerror = () => {
        reject(new Error('Failed to load image for compression'));
      };

      img.src = e.target?.result as string;
    };

    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };

    reader.readAsDataURL(file);
  });
}

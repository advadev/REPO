/**
 * Cloudinary Integration
 *
 * IMPORTANT: This system stores only public_id and version, not full URLs.
 * URLs are built dynamically with q_auto,f_auto transformations.
 * Never append file extensions when using f_auto.
 */

// Cloudinary widget type definition
declare global {
  interface Window {
    cloudinary: any;
  }
}

/**
 * CloudinaryImage type for database storage
 * Only stores public_id and version, never full URLs
 */
export interface CloudinaryImage {
  publicId: string;
  version: number;
}

/**
 * Get the Cloudinary cloud name from environment
 */
export const getCloudName = (): string => {
  return process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || '';
};

/**
 * Build optimized Cloudinary URL from public_id and version
 *
 * ALWAYS uses:
 * - q_auto for automatic quality optimization
 * - f_auto for automatic format selection (WebP/AVIF/JPEG)
 * - NO file extension (f_auto handles format)
 *
 * URL structure: https://res.cloudinary.com/<cloud_name>/image/upload/q_auto,f_auto/v<version>/<public_id>
 */
export const buildCloudinaryUrl = (
  image: CloudinaryImage | string,
  transformations?: {
    width?: number;
    height?: number;
    crop?: 'fill' | 'fit' | 'scale' | 'crop' | 'thumb' | 'limit' | 'pad';
    gravity?: 'auto' | 'face' | 'faces' | 'center' | 'north' | 'south' | 'east' | 'west';
    quality?: 'auto' | 'auto:best' | 'auto:good' | 'auto:eco' | 'auto:low';
  }
): string => {
  const cloudName = getCloudName();
  if (!cloudName) {
    console.warn('Cloudinary cloud name not configured');
    return '';
  }

  // Handle string input (could be legacy URL or already a publicId)
  let publicId: string;
  let version: number | undefined;

  if (typeof image === 'string') {
    // Check if it's a full Cloudinary URL - parse it
    if (image.includes('cloudinary.com')) {
      const parsed = parseCloudinaryUrl(image);
      if (parsed) {
        publicId = parsed.publicId;
        version = parsed.version;
      } else {
        // Can't parse, return original
        return image;
      }
    } else {
      // Assume it's a publicId
      publicId = image;
    }
  } else {
    publicId = image.publicId;
    version = image.version;
  }

  if (!publicId) return '';

  // Build transformation string - ALWAYS start with q_auto,f_auto
  const transforms: string[] = ['q_auto', 'f_auto'];

  if (transformations) {
    const { width, height, crop = 'fill', gravity, quality } = transformations;

    if (width || height) {
      transforms.push(`c_${crop}`);
      if (width) transforms.push(`w_${width}`);
      if (height) transforms.push(`h_${height}`);
    }

    if (gravity) {
      transforms.push(`g_${gravity}`);
    }

    // Override quality if specified (still uses auto variants)
    if (quality && quality !== 'auto') {
      // Replace the first q_auto with the specific quality
      const qIndex = transforms.indexOf('q_auto');
      if (qIndex !== -1) {
        transforms[qIndex] = `q_${quality}`;
      }
    }
  }

  const transformString = transforms.join(',');

  // Build URL WITHOUT file extension (f_auto handles format)
  // Structure: https://res.cloudinary.com/<cloud_name>/image/upload/<transforms>/v<version>/<public_id>
  if (version) {
    return `https://res.cloudinary.com/${cloudName}/image/upload/${transformString}/v${version}/${publicId}`;
  } else {
    return `https://res.cloudinary.com/${cloudName}/image/upload/${transformString}/${publicId}`;
  }
};

/**
 * Parse a full Cloudinary URL to extract public_id and version
 * Useful for migrating legacy data or handling URLs from external sources
 */
export const parseCloudinaryUrl = (url: string): CloudinaryImage | null => {
  if (!url || !url.includes('cloudinary.com')) {
    return null;
  }

  try {
    // Remove any file extension first
    const urlWithoutExt = url.replace(/\.(jpg|jpeg|png|gif|webp|avif|svg)$/i, '');

    // Pattern: /upload/[optional-transforms]/v<version>/<public_id>
    // or: /upload/[optional-transforms]/<public_id>
    const uploadMatch = urlWithoutExt.match(/\/upload\/(?:[^/]+\/)*(?:v(\d+)\/)?(.+)$/);

    if (uploadMatch) {
      const version = uploadMatch[1] ? parseInt(uploadMatch[1], 10) : Date.now();
      let publicId = uploadMatch[2];

      // Clean up the publicId - remove any remaining transforms that might be prefixed
      // This handles cases where transforms are in the path
      if (publicId.includes(',')) {
        // There might be transforms mixed in - take the last segment
        const segments = publicId.split('/');
        publicId = segments[segments.length - 1];

        // Reconstruct with folder path if present
        if (segments.length > 1) {
          const folderPath = segments.slice(0, -1).filter(s => !s.includes(',')).join('/');
          if (folderPath) {
            publicId = `${folderPath}/${publicId}`;
          }
        }
      }

      return {
        publicId,
        version,
      };
    }

    return null;
  } catch (error) {
    console.error('Failed to parse Cloudinary URL:', error);
    return null;
  }
};

/**
 * Create CloudinaryImage object from upload result
 * Use this in the ImageUpload component after successful upload
 */
export const createCloudinaryImage = (uploadResult: {
  public_id: string;
  version?: number;
}): CloudinaryImage => {
  return {
    publicId: uploadResult.public_id,
    version: uploadResult.version || Date.now(),
  };
};

/**
 * Serialize CloudinaryImage for database storage
 * Stores as "publicId|version" string
 */
export const serializeCloudinaryImage = (image: CloudinaryImage): string => {
  return `${image.publicId}|${image.version}`;
};

/**
 * Deserialize CloudinaryImage from database
 */
export const deserializeCloudinaryImage = (serialized: string): CloudinaryImage | null => {
  if (!serialized) return null;

  // Check if it's a full URL (legacy data)
  if (serialized.includes('cloudinary.com')) {
    return parseCloudinaryUrl(serialized);
  }

  // Check if it's our serialized format
  if (serialized.includes('|')) {
    const [publicId, versionStr] = serialized.split('|');
    return {
      publicId,
      version: parseInt(versionStr, 10),
    };
  }

  // Assume it's just a publicId
  return {
    publicId: serialized,
    version: Date.now(),
  };
};

/**
 * Get image URL for display (handles both legacy URLs and new format)
 * This is the main function to use when displaying images
 */
export const getImageUrl = (
  value: string | CloudinaryImage | null | undefined,
  transformations?: {
    width?: number;
    height?: number;
    crop?: 'fill' | 'fit' | 'scale' | 'crop' | 'thumb' | 'limit' | 'pad';
    gravity?: 'auto' | 'face' | 'faces' | 'center';
    quality?: 'auto' | 'auto:best' | 'auto:good' | 'auto:eco' | 'auto:low';
  }
): string => {
  if (!value) return '';

  // If it's already a CloudinaryImage object
  if (typeof value === 'object' && 'publicId' in value) {
    return buildCloudinaryUrl(value, transformations);
  }

  // If it's a string
  if (typeof value === 'string') {
    // Check if it's a full Cloudinary URL
    if (value.includes('cloudinary.com')) {
      return buildCloudinaryUrl(value, transformations);
    }

    // Check if it's our serialized format
    if (value.includes('|')) {
      const image = deserializeCloudinaryImage(value);
      if (image) {
        return buildCloudinaryUrl(image, transformations);
      }
    }

    // Check if it's a local/static image path
    if (value.startsWith('/') || value.startsWith('http')) {
      return value;
    }

    // Assume it's a publicId
    return buildCloudinaryUrl({ publicId: value, version: Date.now() }, transformations);
  }

  return '';
};

// ============================================
// Upload Widget Functions
// ============================================

/**
 * Load Cloudinary Upload Widget script
 */
export const loadCloudinaryWidget = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (window.cloudinary) {
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://upload-widget.cloudinary.com/global/all.js';
    script.async = true;

    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Cloudinary widget'));

    document.body.appendChild(script);
  });
};

export interface CloudinaryUploadResult {
  event: string;
  info: {
    secure_url: string;
    public_id: string;
    version: number;
    format: string;
    width: number;
    height: number;
    bytes: number;
    thumbnail_url: string;
  };
}

export interface CloudinaryUploadOptions {
  cloudName: string;
  uploadPreset?: string;
  multiple?: boolean;
  maxFiles?: number;
  maxFileSize?: number;
  folder?: string;
  sources?: string[];
  cropping?: boolean;
  croppingAspectRatio?: number;
  onSuccess: (result: CloudinaryUploadResult) => void;
  onError?: (error: any) => void;
}

/**
 * Open Cloudinary Upload Widget
 */
export const openCloudinaryWidget = async (options: CloudinaryUploadOptions) => {
  await loadCloudinaryWidget();

  const {
    cloudName,
    uploadPreset = 'ml_default',
    multiple = false,
    maxFiles = 5,
    maxFileSize = 3145728,
    folder = 'afc',
    sources = ['local', 'url', 'camera'],
    cropping = false,
    croppingAspectRatio,
    onSuccess,
    onError,
  } = options;

  const widget = window.cloudinary.createUploadWidget(
    {
      cloudName,
      uploadPreset,
      multiple,
      maxFiles,
      maxFileSize,
      folder,
      sources,
      cropping,
      croppingAspectRatio,
      clientAllowedFormats: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'heic', 'heif'],
      showPoweredBy: false,
      styles: {
        palette: {
          window: '#FFFFFF',
          windowBorder: '#1a4d2e',
          tabIcon: '#1a4d2e',
          menuIcons: '#1a4d2e',
          textDark: '#1a4d2e',
          textLight: '#FFFFFF',
          link: '#8fbc8f',
          action: '#1a4d2e',
          inactiveTabIcon: '#8fbc8f',
          error: '#F44235',
          inProgress: '#1a4d2e',
          complete: '#8fbc8f',
          sourceBg: '#faf9f6',
        },
        fonts: {
          default: {
            active: true,
          },
        },
      },
    },
    (error: any, result: CloudinaryUploadResult) => {
      if (!error && result && result.event === 'success') {
        onSuccess(result);
      } else if (error && onError) {
        onError(error);
      }
    }
  );

  widget.open();
};

// ============================================
// Legacy URL Helpers (for backward compatibility)
// ============================================

/**
 * @deprecated Use buildCloudinaryUrl instead
 * This function is kept for backward compatibility
 */
export const getCloudinaryUrl = (
  publicId: string,
  options: {
    width?: number;
    height?: number;
    crop?: string;
    quality?: string | number;
    format?: string;
  } = {}
): string => {
  return buildCloudinaryUrl(
    { publicId, version: Date.now() },
    {
      width: options.width,
      height: options.height,
      crop: options.crop as any,
    }
  );
};

/**
 * Cloudinary Upload Widget Integration
 * Provides client-side image upload functionality
 */

// Cloudinary widget type definition
declare global {
  interface Window {
    cloudinary: any;
  }
}

/**
 * Load Cloudinary Upload Widget script
 */
export const loadCloudinaryWidget = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    // Check if already loaded
    if (window.cloudinary) {
      resolve();
      return;
    }

    // Create script element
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
  maxFileSize?: number; // in bytes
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
    maxFileSize = 3145728, // 3MB default (optimized for 512MB server)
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

/**
 * Generate Cloudinary URL with transformations
 * Always includes f_auto,q_auto for automatic optimization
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
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

  if (!cloudName || !publicId) return '';

  const { width, height, crop = 'fill', quality = 'auto', format = 'auto' } = options;

  // Always start with f_auto,q_auto for automatic optimization
  let transformations = 'f_auto,q_auto';

  if (width || height) {
    transformations += `,c_${crop}`;
    if (width) transformations += `,w_${width}`;
    if (height) transformations += `,h_${height}`;
  }

  // Add quality/format overrides if specified (but f_auto,q_auto takes precedence)
  if (quality !== 'auto') {
    transformations += `,q_${quality}`;
  }
  if (format !== 'auto') {
    transformations += `,f_${format}`;
  }

  return `https://res.cloudinary.com/${cloudName}/image/upload/${transformations}/${publicId}`;
};

/**
 * Delete image from Cloudinary (requires backend implementation)
 */
export const deleteCloudinaryImage = async (publicId: string): Promise<void> => {
  // This should be handled by backend for security
  // Frontend just needs to remove the URL from state
  console.log('Delete image:', publicId);
  // Backend endpoint would be: DELETE /api/cloudinary/delete
};

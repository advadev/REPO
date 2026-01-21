'use client';

import { useState, useRef, useEffect } from 'react';
import { Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react';
import { openCloudinaryWidget, getCloudinaryUrl } from '@/lib/cloudinary';
import { ensureAutoOptimization } from '@/lib/image-utils';
import { toast } from 'sonner';
import Image from 'next/image';

interface ImageUploadProps {
  value?: string | string[];
  onChange: (value: string | string[]) => void;
  multiple?: boolean;
  maxFiles?: number;
  folder?: string;
  label?: string;
  description?: string;
  disabled?: boolean;
  aspectRatio?: number; // For cropping (e.g., 16/9, 1, 4/3)
}

export function ImageUpload({
  value,
  onChange,
  multiple = false,
  maxFiles = 5,
  folder = 'afc',
  label,
  description,
  disabled = false,
  aspectRatio,
}: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false);

  const images = Array.isArray(value) ? value : value ? [value] : [];

  // Use ref to always have current images in the callback (fixes stale closure)
  const imagesRef = useRef(images);
  useEffect(() => {
    imagesRef.current = images;
  }, [images]);

  const handleUpload = async () => {
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

    if (!cloudName || cloudName === 'your-cloud-name') {
      toast.error('Cloudinary is not configured. Please set NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME in your environment variables.');
      return;
    }

    setIsUploading(true);

    try {
      await openCloudinaryWidget({
        cloudName,
        uploadPreset: 'ml_default', // Make sure this preset exists in your Cloudinary account
        multiple,
        maxFiles: multiple ? maxFiles - images.length : 1,
        folder,
        cropping: !!aspectRatio,
        croppingAspectRatio: aspectRatio,
        onSuccess: (result) => {
          // Ensure f_auto,q_auto is in the URL for automatic optimization
          const imageUrl = ensureAutoOptimization(result.info.secure_url);

          if (multiple) {
            // Use ref to get current images (fixes stale closure bug)
            const currentImages = imagesRef.current;
            const newImages = [...currentImages, imageUrl];
            imagesRef.current = newImages; // Update ref immediately for next callback
            onChange(newImages);
          } else {
            onChange(imageUrl);
          }

          toast.success('Image uploaded successfully!');
          setIsUploading(false);
        },
        onError: (error) => {
          console.error('Upload error:', error);
          toast.error('Failed to upload image');
          setIsUploading(false);
        },
      });
    } catch (error) {
      console.error('Widget error:', error);
      toast.error('Failed to open upload widget');
      setIsUploading(false);
    }
  };

  const handleRemove = (index: number) => {
    if (multiple) {
      const newImages = images.filter((_, i) => i !== index);
      onChange(newImages);
    } else {
      onChange('');
    }
  };

  const canUploadMore = multiple ? images.length < maxFiles : images.length === 0;

  return (
    <div className="space-y-3">
      {/* Label */}
      {label && (
        <div>
          <label className="block text-sm font-semibold text-forest-900 mb-1">
            {label}
          </label>
          {description && (
            <p className="text-sm text-forest-600">{description}</p>
          )}
        </div>
      )}

      {/* Upload Button */}
      {canUploadMore && (
        <button
          type="button"
          onClick={handleUpload}
          disabled={disabled || isUploading}
          className="w-full flex flex-col items-center justify-center gap-3 p-8 border-2 border-dashed border-forest-300 rounded-2xl hover:border-sage-500 hover:bg-sage-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          {isUploading ? (
            <>
              <Loader2 className="w-12 h-12 text-sage-600 animate-spin" />
              <p className="text-sm font-medium text-forest-700">Uploading...</p>
            </>
          ) : (
            <>
              <div className="w-16 h-16 rounded-2xl bg-sage-100 flex items-center justify-center group-hover:bg-sage-200 transition-colors">
                <Upload className="w-8 h-8 text-sage-600" />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-forest-900 mb-1">
                  Click to upload {multiple && 'images'}
                </p>
                <p className="text-xs text-forest-600">
                  JPG, JPEG, PNG, GIF, WEBP, or HEIC (max 3MB)
                </p>
                {multiple && (
                  <p className="text-xs text-forest-500 mt-1">
                    {images.length} / {maxFiles} images uploaded
                  </p>
                )}
              </div>
            </>
          )}
        </button>
      )}

      {/* Image Previews */}
      {images.length > 0 && (
        <div className={`grid ${multiple ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-1'} gap-4`}>
          {images.map((imageUrl, index) => (
            <div
              key={index}
              className="relative group rounded-2xl overflow-hidden bg-forest-100 aspect-square"
            >
              <Image
                src={imageUrl}
                alt={`Upload ${index + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 33vw"
              />

              {/* Overlay with delete button */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => handleRemove(index)}
                  disabled={disabled}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-red-600 hover:bg-red-700 rounded-xl disabled:opacity-50"
                  title="Remove image"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              {/* Image indicator */}
              <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-lg">
                <p className="text-xs text-white font-medium flex items-center gap-1">
                  <ImageIcon className="w-3 h-3" />
                  {index + 1}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Helper text */}
      {multiple && images.length > 0 && canUploadMore && (
        <p className="text-xs text-forest-600 text-center">
          You can upload {maxFiles - images.length} more {maxFiles - images.length === 1 ? 'image' : 'images'}
        </p>
      )}
    </div>
  );
}

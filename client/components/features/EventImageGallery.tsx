'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { ImageLightbox } from '@/components/ui/ImageLightbox';

interface EventImageGalleryProps {
  images: string[];
  title: string;
  thumbnail?: string;
  locale?: string;
}

export function EventImageGallery({ images, title, thumbnail, locale = 'en' }: EventImageGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleImageClick = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  if (!images || images.length === 0) return null;

  return (
    <>
      {/* Image Gallery Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {images.map((image, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => handleImageClick(index)}
            className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
          >
            <Image
              src={image}
              alt={`${title} - Image ${index + 1}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Dark overlay on hover */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />

            {/* Expand Icon on Hover */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-xl">
                <Expand className="w-5 h-5 text-forest-900" />
              </div>
            </div>

            {/* Main/Thumbnail Badge */}
            {thumbnail === image && (
              <div className="absolute top-2 left-2 px-3 py-1.5 bg-sage-600 text-white text-xs font-bold rounded-lg shadow-lg">
                {locale === 'ar' ? 'رئيسية' : 'Main'}
              </div>
            )}

            {/* Image number */}
            <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-lg">
              <span className="text-xs text-white font-medium">{index + 1}/{images.length}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Image Lightbox */}
      <ImageLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={images}
        currentIndex={currentImageIndex}
        onNavigate={setCurrentImageIndex}
        alt={title}
      />
    </>
  );
}

'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { getImageUrl } from '@/lib/cloudinary';

interface ImageLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  currentIndex: number;
  onNavigate: (index: number) => void;
  alt?: string;
}

export function ImageLightbox({
  isOpen,
  onClose,
  images,
  currentIndex,
  onNavigate,
  alt = 'Image',
}: ImageLightboxProps) {
  // Handle keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrevious();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex]);

  // Disable body scroll when lightbox is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handlePrevious = () => {
    if (currentIndex > 0) {
      onNavigate(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < images.length - 1) {
      onNavigate(currentIndex + 1);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/95 backdrop-blur-lg z-[100] cursor-pointer"
            aria-hidden="true"
          />

          {/* Lightbox Container */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4">
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 md:top-8 md:right-8 p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all duration-300 group z-10"
              aria-label="Close"
            >
              <X className="w-6 h-6 md:w-8 md:h-8 text-white group-hover:rotate-90 transition-transform duration-300" />
            </button>

            {/* Image Counter */}
            <div className="absolute top-4 left-4 md:top-8 md:left-8 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm z-10">
              <span className="text-white font-semibold text-sm md:text-base">
                {currentIndex + 1} / {images.length}
              </span>
            </div>

            {/* Previous Button */}
            {currentIndex > 0 && (
              <button
                onClick={handlePrevious}
                className="absolute left-2 md:left-8 p-3 md:p-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all duration-300 group z-10"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6 md:w-8 md:h-8 text-white group-hover:-translate-x-1 transition-transform" />
              </button>
            )}

            {/* Next Button */}
            {currentIndex < images.length - 1 && (
              <button
                onClick={handleNext}
                className="absolute right-2 md:right-8 p-3 md:p-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all duration-300 group z-10"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6 md:w-8 md:h-8 text-white group-hover:translate-x-1 transition-transform" />
              </button>
            )}

            {/* Main Image */}
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative w-full h-full max-w-7xl max-h-[90vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-full">
                <Image
                  src={getImageUrl(images[currentIndex], { width: 1920, height: 1080, crop: 'fit' })}
                  alt={`${alt} - ${currentIndex + 1}`}
                  fill
                  className="object-contain"
                  priority
                  quality={100}
                  sizes="100vw"
                />
              </div>
            </motion.div>

            {/* Thumbnail Strip (Desktop Only) */}
            {images.length > 1 && (
              <div className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 gap-2 p-3 rounded-2xl bg-white/10 backdrop-blur-sm max-w-3xl overflow-x-auto">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => onNavigate(index)}
                    className={`relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 transition-all duration-300 ${
                      index === currentIndex
                        ? 'ring-4 ring-sage-400 scale-110'
                        : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={getImageUrl(image, { width: 128, height: 128, crop: 'fill' })}
                      alt={`Thumbnail ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Keyboard Hints (Desktop Only) */}
            <div className="hidden md:block absolute bottom-4 left-4 text-white/60 text-xs">
              <p>← → Navigate • ESC Close</p>
            </div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

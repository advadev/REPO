import { Skeleton, SkeletonImage } from '../Skeleton';
import { motion } from 'framer-motion';

interface MenuItemSkeletonProps {
  delay?: number;
}

export function MenuItemSkeleton({ delay = 0 }: MenuItemSkeletonProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay }}
      className="group bg-gradient-to-br from-forest-800/50 to-forest-900/50 rounded-2xl p-5 border border-sage-400/10 shadow-lg backdrop-blur-sm"
    >
      <div className="flex gap-4">
        {/* Image Skeleton */}
        <div className="flex-shrink-0 relative overflow-hidden rounded-xl">
          <Skeleton className="w-24 h-24" variant="rounded" />
        </div>

        {/* Content Skeleton */}
        <div className="flex-grow space-y-3">
          {/* Title & Price */}
          <div className="flex items-start justify-between gap-2">
            <Skeleton className="h-6 w-36" />
            <Skeleton className="h-6 w-16" />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>

          {/* Tags */}
          <div className="flex gap-2 pt-1">
            <Skeleton className="h-6 w-16" variant="rounded" />
            <Skeleton className="h-6 w-20" variant="rounded" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

interface VenueCardSkeletonProps {
  delay?: number;
}

export function VenueCardSkeleton({ delay = 0 }: VenueCardSkeletonProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="relative bg-gradient-to-br from-forest-800/50 to-forest-900/50 rounded-3xl overflow-hidden border border-sage-400/10 shadow-2xl backdrop-blur-sm"
    >
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-sage-400/0 via-sage-400/5 to-sage-400/0 rounded-3xl" />

      {/* Image Skeleton */}
      <div className="relative h-48 overflow-hidden">
        <SkeletonImage aspectRatio="h-full" className="rounded-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div className="space-y-2">
          <Skeleton className="h-7 w-3/4" />
          <Skeleton className="h-5 w-1/2" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
        <Skeleton className="h-12 w-full mt-4" variant="rounded" />
      </div>
    </motion.div>
  );
}

export function MenuCategorySkeleton({ itemCount = 4 }: { itemCount?: number }) {
  return (
    <div className="space-y-6">
      {/* Category Header */}
      <div className="space-y-2">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-64" />
      </div>

      {/* Menu Items */}
      <div className="grid gap-4">
        {Array.from({ length: itemCount }).map((_, i) => (
          <MenuItemSkeleton key={i} delay={i * 0.05} />
        ))}
      </div>
    </div>
  );
}

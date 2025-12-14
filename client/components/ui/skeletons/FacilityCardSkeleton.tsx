import { Skeleton, SkeletonImage, SkeletonText } from '../Skeleton';
import { motion } from 'framer-motion';

export function FacilityCardSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="group relative bg-gradient-to-br from-forest-800/50 to-forest-900/50 rounded-3xl overflow-hidden border border-sage-400/10 shadow-2xl backdrop-blur-sm"
    >
      {/* Animated Glow Border */}
      <div className="absolute inset-0 bg-gradient-to-r from-sage-400/0 via-sage-400/5 to-sage-400/0 rounded-3xl" />

      {/* Image Skeleton */}
      <div className="relative h-64 overflow-hidden">
        <SkeletonImage aspectRatio="h-full" className="rounded-none" />

        {/* Badge Skeleton */}
        <div className="absolute top-4 right-4">
          <Skeleton className="h-8 w-24" variant="rounded" />
        </div>

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/60 to-transparent" />
      </div>

      {/* Content Skeleton */}
      <div className="p-6 space-y-4">
        {/* Title */}
        <div className="space-y-2">
          <Skeleton className="h-7 w-3/4" />
          <Skeleton className="h-5 w-1/2" />
        </div>

        {/* Description */}
        <div className="space-y-2.5 pt-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-4/5" />
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-2 pt-3">
          <Skeleton className="h-7 w-20" variant="rounded" />
          <Skeleton className="h-7 w-28" variant="rounded" />
          <Skeleton className="h-7 w-24" variant="rounded" />
        </div>

        {/* Divider */}
        <div className="border-t border-sage-400/10 my-5" />

        {/* Bottom Section */}
        <div className="flex items-center justify-between pt-2">
          <div className="space-y-2">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-7 w-28" />
          </div>
          <Skeleton className="h-12 w-36" variant="rounded" />
        </div>
      </div>
    </motion.div>
  );
}

interface FacilityCardSkeletonProps {
  delay?: number;
}

export function FacilityCardSkeletonWithDelay({ delay = 0 }: FacilityCardSkeletonProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="group relative bg-gradient-to-br from-forest-800/50 to-forest-900/50 rounded-3xl overflow-hidden border border-sage-400/10 shadow-2xl backdrop-blur-sm"
    >
      {/* Same content as FacilityCardSkeleton but without motion.div wrapper */}
      <div className="absolute inset-0 bg-gradient-to-r from-sage-400/0 via-sage-400/5 to-sage-400/0 rounded-3xl" />

      <div className="relative h-64 overflow-hidden">
        <SkeletonImage aspectRatio="h-full" className="rounded-none" />
        <div className="absolute top-4 right-4">
          <Skeleton className="h-8 w-24" variant="rounded" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/60 to-transparent" />
      </div>

      <div className="p-6 space-y-4">
        <div className="space-y-2">
          <Skeleton className="h-7 w-3/4" />
          <Skeleton className="h-5 w-1/2" />
        </div>

        <div className="space-y-2.5 pt-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-4/5" />
        </div>

        <div className="flex flex-wrap gap-2 pt-3">
          <Skeleton className="h-7 w-20" variant="rounded" />
          <Skeleton className="h-7 w-28" variant="rounded" />
          <Skeleton className="h-7 w-24" variant="rounded" />
        </div>

        <div className="border-t border-sage-400/10 my-5" />

        <div className="flex items-center justify-between pt-2">
          <div className="space-y-2">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-7 w-28" />
          </div>
          <Skeleton className="h-12 w-36" variant="rounded" />
        </div>
      </div>
    </motion.div>
  );
}

export function FacilitiesGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <FacilityCardSkeletonWithDelay key={i} delay={i * 0.1} />
      ))}
    </div>
  );
}

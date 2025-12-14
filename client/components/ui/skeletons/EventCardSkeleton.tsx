import { Skeleton, SkeletonImage } from '../Skeleton';
import { motion } from 'framer-motion';

interface EventCardSkeletonProps {
  delay?: number;
}

export function EventCardSkeleton({ delay = 0 }: EventCardSkeletonProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="group relative bg-gradient-to-br from-forest-800/50 to-forest-900/50 rounded-3xl overflow-hidden border border-sage-400/10 shadow-2xl backdrop-blur-sm"
    >
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-sage-400/0 via-sage-400/5 to-sage-400/0 rounded-3xl" />

      {/* Image Skeleton */}
      <div className="relative h-56 overflow-hidden">
        <SkeletonImage aspectRatio="h-full" className="rounded-none" />

        {/* Status Badge Skeleton */}
        <div className="absolute top-4 left-4">
          <Skeleton className="h-8 w-28" variant="rounded" />
        </div>

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/60 to-transparent" />
      </div>

      {/* Content Skeleton */}
      <div className="p-6 space-y-4">
        {/* Date Badge */}
        <div className="flex items-center gap-3">
          <Skeleton className="h-5 w-5" variant="circular" />
          <Skeleton className="h-4 w-36" />
        </div>

        {/* Title */}
        <div className="space-y-2">
          <Skeleton className="h-7 w-4/5" />
        </div>

        {/* Description */}
        <div className="space-y-2.5 pt-1">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
        </div>

        {/* Divider */}
        <div className="border-t border-sage-400/10 my-5" />

        {/* Bottom Info */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Skeleton className="h-5 w-5" variant="circular" />
            <Skeleton className="h-4 w-40" />
          </div>
          <div className="flex items-center gap-3">
            <Skeleton className="h-5 w-5" variant="circular" />
            <Skeleton className="h-4 w-36" />
          </div>
        </div>

        {/* CTA Button */}
        <Skeleton className="h-12 w-full mt-4" variant="rounded" />
      </div>
    </motion.div>
  );
}

export function EventsGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <EventCardSkeleton key={i} delay={i * 0.1} />
      ))}
    </div>
  );
}

import { Skeleton, SkeletonAvatar, SkeletonText } from '../Skeleton';

export function TestimonialCardSkeleton() {
  return (
    <div className="relative bg-gradient-to-br from-forest-800 to-forest-900 rounded-3xl p-8 border border-sage-400/20 shadow-2xl h-full flex flex-col">
      {/* Top Section */}
      <div className="flex items-start justify-between mb-6">
        {/* Quote Icon */}
        <Skeleton className="w-14 h-14" variant="rounded" />

        {/* Rating Stars */}
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="w-5 h-5" variant="circular" />
          ))}
        </div>
      </div>

      {/* Testimonial Content */}
      <div className="flex-grow mb-6">
        <SkeletonText lines={4} />
      </div>

      {/* Author Section */}
      <div className="flex items-center gap-4 pt-6 border-t border-sage-400/20">
        {/* Avatar */}
        <SkeletonAvatar size="md" />

        {/* Author Info */}
        <div className="flex-grow space-y-2">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-4 w-24" />
        </div>
      </div>
    </div>
  );
}

export function TestimonialsGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <TestimonialCardSkeleton key={i} />
      ))}
    </div>
  );
}

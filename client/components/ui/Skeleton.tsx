import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
  variant?: 'default' | 'rounded' | 'circular';
}

export function Skeleton({ className, variant = 'default' }: SkeletonProps) {
  const variants = {
    default: 'rounded-lg',
    rounded: 'rounded-2xl',
    circular: 'rounded-full',
  };

  return (
    <div className={cn('relative overflow-hidden', variants[variant], className)}>
      {/* Base layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-forest-800/60 to-forest-900/80" />

      {/* Shimmer overlay */}
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-sage-400/10 to-transparent" />

      {/* Subtle glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-sage-400/5 to-transparent opacity-50" />
    </div>
  );
}

// Text Skeleton
export function SkeletonText({
  lines = 3,
  className
}: {
  lines?: number;
  className?: string;
}) {
  return (
    <div className={cn('space-y-3', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={cn(
            'h-4',
            i === lines - 1 ? 'w-3/4' : 'w-full'
          )}
        />
      ))}
    </div>
  );
}

// Image Skeleton
export function SkeletonImage({
  className,
  aspectRatio = 'aspect-video'
}: {
  className?: string;
  aspectRatio?: string;
}) {
  return (
    <Skeleton
      className={cn(aspectRatio, 'w-full', className)}
      variant="rounded"
    />
  );
}

// Card Skeleton
export function SkeletonCard({
  className,
  showImage = true,
  imageAspect = 'aspect-video'
}: {
  className?: string;
  showImage?: boolean;
  imageAspect?: string;
}) {
  return (
    <div className={cn('bg-forest-800/30 rounded-2xl p-6 border border-sage-400/10', className)}>
      {showImage && (
        <SkeletonImage aspectRatio={imageAspect} className="mb-4" />
      )}
      <Skeleton className="h-6 w-3/4 mb-3" />
      <SkeletonText lines={3} />
      <div className="flex gap-2 mt-4">
        <Skeleton className="h-10 w-24" variant="rounded" />
        <Skeleton className="h-10 w-24" variant="rounded" />
      </div>
    </div>
  );
}

// Avatar Skeleton
export function SkeletonAvatar({
  size = 'md',
  className
}: {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizes = {
    sm: 'w-10 h-10',
    md: 'w-14 h-14',
    lg: 'w-20 h-20',
  };

  return (
    <Skeleton
      className={cn(sizes[size], className)}
      variant="circular"
    />
  );
}

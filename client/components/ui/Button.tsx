import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'sage';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  children: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={cn(
          // Base styles
          'inline-flex items-center justify-center font-medium transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-forest-500 focus:ring-offset-2',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
          'rounded-lg',

          // Variant styles
          {
            // Primary - Forest green background
            'bg-forest-700 text-cream-50 hover:bg-forest-600 active:bg-forest-800 shadow-lg hover:shadow-xl':
              variant === 'primary',

            // Secondary - Cream background
            'bg-cream-200 text-forest-800 hover:bg-cream-300 active:bg-cream-400 shadow-lg hover:shadow-xl border-2 border-forest-700':
              variant === 'secondary',

            // Outline - Transparent with border
            'border-2 border-forest-700 text-forest-800 hover:bg-forest-50 active:bg-forest-100':
              variant === 'outline',

            // Ghost - Transparent
            'text-forest-800 hover:bg-forest-50 active:bg-forest-100':
              variant === 'ghost',

            // Sage - Gradient sage for admin dark theme
            'bg-gradient-to-r from-sage-500 to-sage-600 text-white hover:from-sage-600 hover:to-sage-700 active:from-sage-700 active:to-sage-800 shadow-lg shadow-sage-500/30 hover:shadow-xl hover:shadow-sage-500/40':
              variant === 'sage',
          },

          // Size styles
          {
            'px-3 py-1.5 text-sm': size === 'sm',
            'px-6 py-3 text-base': size === 'md',
            'px-8 py-4 text-lg': size === 'lg',
          },

          className
        )}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

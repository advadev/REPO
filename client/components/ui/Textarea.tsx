import { TextareaHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, helperText, required, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-navy-900 dark:text-cream-50 mb-2">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          className={cn(
            'w-full px-4 py-3 rounded-2xl border-2 transition-colors',
            'text-navy-900 dark:text-cream-50 placeholder:text-gray-400 dark:placeholder:text-cream-400',
            'bg-white dark:bg-forest-800/50 border-gray-300 dark:border-cream-200/20',
            'focus:outline-none focus:ring-2 focus:ring-gold-500 dark:focus:ring-sage-500 focus:border-transparent',
            'hover:border-gray-400 dark:hover:border-cream-200/30',
            'disabled:bg-gray-100 dark:disabled:bg-forest-900/50 disabled:cursor-not-allowed',
            'resize-vertical min-h-[120px]',
            error
              ? 'border-red-500 focus:ring-red-500 dark:border-red-400 dark:focus:ring-red-400'
              : '',
            className
          )}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={
            error ? `${props.id}-error` : helperText ? `${props.id}-helper` : undefined
          }
          {...props}
        />
        {error && (
          <p
            id={`${props.id}-error`}
            className="mt-2 text-sm text-red-500 dark:text-red-400"
            role="alert"
          >
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${props.id}-helper`} className="mt-2 text-sm text-gray-600 dark:text-cream-300">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

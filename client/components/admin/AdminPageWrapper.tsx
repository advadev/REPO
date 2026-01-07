'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface AdminPageWrapperProps {
  children: ReactNode;
  title: string;
  description: string;
  icon?: ReactNode;
}

/**
 * AdminPageWrapper - Simplified version for use with AdminLayout
 * Now just renders the page header and content without full-page background
 */
export function AdminPageWrapper({ children, title, description, icon }: AdminPageWrapperProps) {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="glass-dark rounded-3xl p-6 md:p-8 border border-cream-200/20 shadow-2xl">
          <div className="flex items-center gap-4">
            {icon && (
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-gradient-to-br from-sage-500 to-sage-600 flex items-center justify-center shadow-lg flex-shrink-0">
                {icon}
              </div>
            )}
            <div className="overflow-hidden">
              <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-cream-50 truncate">
                {title}
              </h1>
              <p className="text-cream-200 text-sm md:text-base mt-1">{description}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Page Content */}
      <div>{children}</div>
    </div>
  );
}

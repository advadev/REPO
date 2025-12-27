'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface AdminPageWrapperProps {
  children: ReactNode;
  title: string;
  description: string;
  icon?: ReactNode;
}

export function AdminPageWrapper({ children, title, description, icon }: AdminPageWrapperProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900 relative overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-sage-400 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-cream-400 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sage-500 rounded-full blur-3xl"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="glass-dark rounded-3xl p-8 border border-cream-200/20">
              <div className="flex items-center gap-4 mb-2">
                {icon && (
                  <div className="w-14 h-14 rounded-2xl bg-sage-500 flex items-center justify-center shadow-lg">
                    {icon}
                  </div>
                )}
                <div>
                  <h1 className="font-display text-4xl md:text-5xl font-bold text-cream-50">
                    {title}
                  </h1>
                  <p className="text-cream-200 mt-1">{description}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Page Content */}
          {children}
        </div>
      </div>
    </div>
  );
}

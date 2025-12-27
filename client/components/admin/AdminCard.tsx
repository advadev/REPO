'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface AdminCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
}

export function AdminCard({ children, className, delay = 0, hover = true }: AdminCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        'glass-dark rounded-3xl p-6 border border-cream-200/20 shadow-2xl',
        hover && 'hover:shadow-sage-500/20 hover:border-sage-400/40 transition-all duration-300',
        className
      )}
    >
      {children}
    </motion.div>
  );
}

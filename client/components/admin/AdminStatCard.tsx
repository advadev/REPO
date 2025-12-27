'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface AdminStatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  delay?: number;
  gradient?: 'blue' | 'green' | 'purple' | 'orange' | 'sage';
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

const gradientClasses = {
  blue: 'from-blue-500 to-blue-600',
  green: 'from-green-500 to-green-600',
  purple: 'from-purple-500 to-purple-600',
  orange: 'from-orange-500 to-orange-600',
  sage: 'from-sage-500 to-sage-600',
};

export function AdminStatCard({
  title,
  value,
  icon: Icon,
  delay = 0,
  gradient = 'sage',
  trend,
}: AdminStatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="glass-dark rounded-3xl p-6 border border-cream-200/20 shadow-2xl hover:shadow-sage-500/30 transition-all duration-300 group"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-cream-300 text-sm font-semibold mb-2 uppercase tracking-wide">
            {title}
          </p>
          <p className="text-4xl font-bold text-cream-50 mb-2 font-display">
            {value}
          </p>
          {trend && (
            <div className="flex items-center gap-1">
              <span
                className={`text-sm font-semibold ${
                  trend.isPositive ? 'text-green-400' : 'text-red-400'
                }`}
              >
                {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
              </span>
              <span className="text-cream-400 text-xs">vs last month</span>
            </div>
          )}
        </div>
        <div
          className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradientClasses[gradient]} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
        >
          <Icon className="w-7 h-7 text-white" />
        </div>
      </div>
    </motion.div>
  );
}

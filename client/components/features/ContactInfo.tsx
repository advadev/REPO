'use client';

import { useTranslations } from 'next-intl';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export function ContactInfo() {
  const t = useTranslations('contact.info');

  const contactItems = [
    {
      icon: MapPin,
      label: t('address'),
      value: t('addressValue'),
      color: 'from-sage-500 to-sage-600',
      iconBg: 'bg-sage-100',
      iconColor: 'text-sage-600',
    },
    {
      icon: Phone,
      label: t('phone'),
      value: t('phoneValue'),
      color: 'from-forest-500 to-forest-600',
      iconBg: 'bg-forest-100',
      iconColor: 'text-forest-600',
    },
    {
      icon: Mail,
      label: t('email'),
      value: t('emailValue'),
      color: 'from-sage-500 to-sage-600',
      iconBg: 'bg-sage-100',
      iconColor: 'text-sage-600',
    },
    {
      icon: Clock,
      label: t('hours'),
      value: t('hoursValue'),
      color: 'from-forest-500 to-forest-600',
      iconBg: 'bg-forest-100',
      iconColor: 'text-forest-600',
    },
  ];

  return (
    <div className="space-y-4">
      {contactItems.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.02, x: 4 }}
            className="group relative"
          >
            {/* Glow Effect */}
            <div className={`absolute -inset-0.5 bg-gradient-to-r ${item.color} rounded-2xl opacity-0 group-hover:opacity-20 blur transition duration-300`} />

            {/* Card */}
            <div className="relative bg-white rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 p-6 flex items-start gap-4">
              {/* Icon */}
              <div className={`flex-shrink-0 w-14 h-14 ${item.iconBg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                <Icon className={`w-7 h-7 ${item.iconColor}`} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-forest-900 mb-1 text-sm uppercase tracking-wider">
                  {item.label}
                </p>
                <p className="text-forest-700 font-medium break-words">
                  {item.value}
                </p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

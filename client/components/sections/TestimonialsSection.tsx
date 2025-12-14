'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Quote, Star, CheckCircle2, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

export function TestimonialsSection() {
  const t = useTranslations('home.testimonials');

  const testimonials = [
    {
      id: 1,
      name: t('testimonial1.name'),
      role: t('testimonial1.role'),
      content: t('testimonial1.content'),
      rating: 5,
      verified: true,
      image: '/images/testimonials/member-1.webp', // Professional portrait
    },
    {
      id: 2,
      name: t('testimonial2.name'),
      role: t('testimonial2.role'),
      content: t('testimonial2.content'),
      rating: 5,
      verified: true,
      image: '/images/testimonials/member-2.webp', // Professional portrait
    },
    {
      id: 3,
      name: t('testimonial3.name'),
      role: t('testimonial3.role'),
      content: t('testimonial3.content'),
      rating: 5,
      verified: true,
      image: '/images/testimonials/member-3.webp', // Professional portrait
    },
  ];

  return (
    <section className="py-24 bg-forest-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-sage-400 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cream-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Decorative Pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }} />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          {/* Badge */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-sage-400/20 backdrop-blur-sm border border-sage-400/30 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4 text-sage-300" />
            <span className="text-sm font-semibold text-sage-200 uppercase tracking-widest">
              {t('label')}
            </span>
          </motion.div>

          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-cream-50 mb-6">
            {t('title')}
          </h2>
          <p className="text-cream-200 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            {t('subtitle')}
          </p>

          {/* Decorative Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-24 h-1 bg-gradient-to-r from-transparent via-sage-400 to-transparent mx-auto mt-8"
          />
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1]
              }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative"
            >
              {/* Glow Effect on Hover */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-sage-400 to-forest-400 rounded-3xl opacity-0 group-hover:opacity-20 blur transition duration-500" />

              {/* Card */}
              <div className="relative bg-gradient-to-br from-forest-800 to-forest-900 rounded-3xl p-8 border border-sage-400/20 shadow-2xl h-full flex flex-col">
                {/* Top Section */}
                <div className="flex items-start justify-between mb-6">
                  {/* Quote Icon */}
                  <div className="relative">
                    <div className="absolute inset-0 bg-sage-400/20 blur-xl rounded-full" />
                    <div className="relative w-14 h-14 bg-sage-400/10 rounded-2xl flex items-center justify-center border border-sage-400/30 group-hover:border-sage-400/50 transition-colors">
                      <Quote className="w-7 h-7 text-sage-300 group-hover:text-sage-200 transition-colors" />
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.15 + i * 0.1 }}
                      >
                        <Star className="w-5 h-5 fill-sage-400 text-sage-400 drop-shadow-[0_0_8px_rgba(110,143,121,0.5)]" />
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Testimonial Content */}
                <blockquote className="flex-grow mb-6">
                  <p className="text-cream-100 text-base md:text-lg leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                </blockquote>

                {/* Author Section */}
                <div className="flex items-center gap-4 pt-6 border-t border-sage-400/20">
                  {/* Avatar with Real Photo */}
                  <TestimonialAvatar
                    name={testimonial.name}
                    image={testimonial.image}
                  />

                  {/* Author Info */}
                  <div className="flex-grow">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-cream-50 text-lg">
                        {testimonial.name}
                      </h4>
                      {testimonial.verified && (
                        <CheckCircle2 className="w-4 h-4 text-sage-400 fill-sage-400/20" />
                      )}
                    </div>
                    <p className="text-sm text-cream-300/80 flex items-center gap-1">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats/Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-20 flex flex-wrap justify-center items-center gap-8 md:gap-16"
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-sage-300 mb-1">5,000+</div>
            <div className="text-cream-300/80 text-sm uppercase tracking-wider">Happy Members</div>
          </div>
          <div className="hidden md:block w-px h-12 bg-sage-400/30" />
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-sage-300 mb-1">148</div>
            <div className="text-cream-300/80 text-sm uppercase tracking-wider">Years of Legacy</div>
          </div>
          <div className="hidden md:block w-px h-12 bg-sage-400/30" />
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-sage-300 mb-1">4.9/5</div>
            <div className="text-cream-300/80 text-sm uppercase tracking-wider">Member Rating</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Avatar Component with Image Fallback
function TestimonialAvatar({ name, image }: { name: string; image: string }) {
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="relative w-14 h-14 flex-shrink-0">
      {/* Animated Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-sage-300 to-forest-300 rounded-full animate-pulse opacity-50" />

      {/* Avatar Container */}
      <div className="relative w-full h-full rounded-full border-2 border-sage-300/30 shadow-lg overflow-hidden bg-gradient-to-br from-sage-400 to-forest-500">
        {!imageError ? (
          <>
            <Image
              src={image}
              alt={name}
              fill
              className={`object-cover transition-opacity duration-300 ${
                isLoading ? 'opacity-0' : 'opacity-100'
              }`}
              sizes="56px"
              onError={() => setImageError(true)}
              onLoad={() => setIsLoading(false)}
            />
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-cream-50 font-bold text-xl">
                  {name.charAt(0)}
                </span>
              </div>
            )}
          </>
        ) : (
          // Fallback to initial if image fails
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-cream-50 font-bold text-xl">
              {name.charAt(0)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

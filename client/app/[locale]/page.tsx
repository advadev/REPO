import { Hero } from '@/components/sections/Hero';
import { FeaturesSection } from '@/components/sections/FeaturesSection';
import { HeritageSection } from '@/components/sections/HeritageSection';
import { StatsSection } from '@/components/sections/StatsSection';
import { GallerySection } from '@/components/sections/GallerySection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { CTASection } from '@/components/sections/CTASection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturesSection />
      <HeritageSection />
      <StatsSection />
      <GallerySection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}

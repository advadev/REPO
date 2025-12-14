'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: string) => {
    // Replace current locale in pathname
    const newPathname = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPathname);
  };

  return (
    <button
      onClick={() => switchLocale(locale === 'en' ? 'ar' : 'en')}
      className={cn(
        'flex items-center gap-2 px-4 py-2 rounded-lg',
        'bg-white/10 hover:bg-white/20 transition-colors',
        'text-white font-medium',
        'focus:outline-none focus:ring-2 focus:ring-gold-500'
      )}
      aria-label={`Switch to ${locale === 'en' ? 'Arabic' : 'English'}`}
    >
      <Globe className="w-5 h-5" />
      <span>{locale === 'en' ? 'عربي' : 'English'}</span>
    </button>
  );
}

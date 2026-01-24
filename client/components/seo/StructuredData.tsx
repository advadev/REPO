'use client';

import Script from 'next/script';

interface StructuredDataProps {
  locale: string;
}

export function StructuredData({ locale }: StructuredDataProps) {
  const isArabic = locale === 'ar';

  // Local Business Schema
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'SportsActivityLocation',
    '@id': 'https://www.americanfamilyclub.com/#organization',
    name: isArabic ? 'نادي العائلة الأمريكية' : 'American Family Club',
    alternateName: ['AFC', 'American Family Club Aleppo', 'نادي العائلة الأمريكية حلب'],
    description: isArabic
      ? 'نادي العائلة الأمريكية في حلب - أفضل نادي عائلي في سوريا. ملاعب بادل، مطاعم، مقاهي، قاعات VIP وفعاليات عائلية.'
      : "American Family Club in Aleppo - Syria's premier family destination with padel courts, restaurants, cafes, VIP halls and family events.",
    url: 'https://www.americanfamilyclub.com',
    logo: 'https://www.americanfamilyclub.com/images/logo.jpg',
    image: 'https://www.americanfamilyclub.com/images/og-image.jpg',
    telephone: '+963-21-XXX-XXXX',
    email: 'info@americanfamilyclub.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'American Family Club',
      addressLocality: isArabic ? 'حلب' : 'Aleppo',
      addressRegion: isArabic ? 'محافظة حلب' : 'Aleppo Governorate',
      addressCountry: {
        '@type': 'Country',
        name: isArabic ? 'سوريا' : 'Syria',
      },
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 36.2021,
      longitude: 37.1343,
    },
    areaServed: [
      {
        '@type': 'City',
        name: isArabic ? 'حلب' : 'Aleppo',
      },
      {
        '@type': 'Country',
        name: isArabic ? 'سوريا' : 'Syria',
      },
    ],
    priceRange: '$$',
    currenciesAccepted: 'SYP, USD',
    paymentAccepted: 'Cash',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '08:00',
        closes: '22:00',
      },
    ],
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Padel Courts', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Restaurant', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Cafe', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'VIP Hall', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Family Friendly', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Parking', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'WiFi', value: true },
    ],
    sameAs: [
      'https://www.instagram.com/american.family.clubbbb/',
    ],
  };

  // Organization Schema
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: isArabic ? 'نادي العائلة الأمريكية' : 'American Family Club',
    url: 'https://www.americanfamilyclub.com',
    logo: 'https://www.americanfamilyclub.com/images/logo.jpg',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      availableLanguage: ['English', 'Arabic'],
    },
    sameAs: [
      'https://www.instagram.com/american.family.clubbbb/',
    ],
  };

  // Website Schema
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: isArabic ? 'نادي العائلة الأمريكية' : 'American Family Club',
    url: 'https://www.americanfamilyclub.com',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `https://www.americanfamilyclub.com/${locale}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
    inLanguage: isArabic ? 'ar-SY' : 'en',
  };

  // Breadcrumb Schema for homepage
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: isArabic ? 'الرئيسية' : 'Home',
        item: `https://www.americanfamilyclub.com/${locale}`,
      },
    ],
  };

  return (
    <>
      <Script
        id="local-business-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Script
        id="website-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}

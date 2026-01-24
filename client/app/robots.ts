import { MetadataRoute } from 'next';

// Remove trailing slash from BASE_URL if present
const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://americanfamilyclub.com').replace(/\/$/, '');

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/admin/',
          '/*/admin/',
          '/dashboard/',
          '/*/dashboard/',
          '/login',
          '/*/login',
          '/profile',
          '/*/profile',
          '/_next/',
          '/static/',
        ],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: [
          '/api/',
          '/admin/',
          '/*/admin/',
          '/dashboard/',
          '/*/dashboard/',
          '/login',
          '/*/login',
          '/profile',
          '/*/profile',
        ],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}

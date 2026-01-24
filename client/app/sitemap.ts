import { MetadataRoute } from 'next';

// Remove trailing slash from BASE_URL if present
const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://americanfamilyclub.com').replace(/\/$/, '');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const locales = ['en', 'ar'];
  const currentDate = new Date();

  // Static pages
  const staticPages = [
    '',           // Home
    '/about',
    '/facilities',
    '/events',
    '/menu',
    '/contact',
    '/blog',
  ];

  // Generate entries for static pages in both locales
  const staticEntries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const page of staticPages) {
      staticEntries.push({
        url: `${BASE_URL}/${locale}${page}`,
        lastModified: currentDate,
        changeFrequency: page === '' ? 'daily' : 'weekly',
        priority: page === '' ? 1.0 : 0.8,
        alternates: {
          languages: {
            en: `${BASE_URL}/en${page}`,
            ar: `${BASE_URL}/ar${page}`,
          },
        },
      });
    }
  }

  // Dynamic pages - Fetch from API
  let dynamicEntries: MetadataRoute.Sitemap = [];

  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

    // Fetch facilities
    const facilitiesRes = await fetch(`${apiUrl}/facilities?isActive=true`, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (facilitiesRes.ok) {
      const facilitiesData = await facilitiesRes.json();
      const facilities = facilitiesData.data || [];

      // Facilities don't have individual pages in current setup
      // If they did, we would add them here
    }

    // Fetch events
    const eventsRes = await fetch(`${apiUrl}/events`, {
      next: { revalidate: 3600 },
    });

    if (eventsRes.ok) {
      const eventsData = await eventsRes.json();
      const events = eventsData.data || [];

      for (const event of events) {
        for (const locale of locales) {
          dynamicEntries.push({
            url: `${BASE_URL}/${locale}/events/${event._id}`,
            lastModified: new Date(event.updatedAt || event.createdAt),
            changeFrequency: 'weekly',
            priority: 0.7,
            alternates: {
              languages: {
                en: `${BASE_URL}/en/events/${event._id}`,
                ar: `${BASE_URL}/ar/events/${event._id}`,
              },
            },
          });
        }
      }
    }

    // Fetch blog articles
    const articlesRes = await fetch(`${apiUrl}/articles?status=published`, {
      next: { revalidate: 3600 },
    });

    if (articlesRes.ok) {
      const articlesData = await articlesRes.json();
      const articles = articlesData.data || [];

      for (const article of articles) {
        // English version
        if (article.slug?.en) {
          dynamicEntries.push({
            url: `${BASE_URL}/en/blog/${article.slug.en}`,
            lastModified: new Date(article.updatedAt || article.publishedAt),
            changeFrequency: 'monthly',
            priority: 0.6,
            alternates: {
              languages: {
                en: `${BASE_URL}/en/blog/${article.slug.en}`,
                ar: `${BASE_URL}/ar/blog/${article.slug.ar}`,
              },
            },
          });
        }

        // Arabic version
        if (article.slug?.ar) {
          dynamicEntries.push({
            url: `${BASE_URL}/ar/blog/${article.slug.ar}`,
            lastModified: new Date(article.updatedAt || article.publishedAt),
            changeFrequency: 'monthly',
            priority: 0.6,
            alternates: {
              languages: {
                en: `${BASE_URL}/en/blog/${article.slug.en}`,
                ar: `${BASE_URL}/ar/blog/${article.slug.ar}`,
              },
            },
          });
        }
      }
    }

    // Fetch menu facilities (facilities with menu items)
    const menuFacilitiesRes = await fetch(`${apiUrl}/facilities?isActive=true&hasMenu=true`, {
      next: { revalidate: 3600 },
    });

    if (menuFacilitiesRes.ok) {
      const menuFacilitiesData = await menuFacilitiesRes.json();
      const menuFacilities = menuFacilitiesData.data || [];

      for (const facility of menuFacilities) {
        if (facility.slug) {
          for (const locale of locales) {
            dynamicEntries.push({
              url: `${BASE_URL}/${locale}/menu/${facility.slug}`,
              lastModified: new Date(facility.updatedAt || facility.createdAt),
              changeFrequency: 'weekly',
              priority: 0.7,
              alternates: {
                languages: {
                  en: `${BASE_URL}/en/menu/${facility.slug}`,
                  ar: `${BASE_URL}/ar/menu/${facility.slug}`,
                },
              },
            });
          }
        }
      }
    }
  } catch (error) {
    console.error('Error fetching dynamic sitemap data:', error);
    // Continue with static entries only
  }

  return [...staticEntries, ...dynamicEntries];
}

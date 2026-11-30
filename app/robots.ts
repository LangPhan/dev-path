import type { MetadataRoute } from 'next';

const SITE_URL = process.env.APP_URL || 'https://devpath.studio';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

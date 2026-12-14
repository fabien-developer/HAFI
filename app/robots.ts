import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/provider', '/portal', '/settings'] },
    sitemap: 'https://hafi-opal.vercel.app/sitemap.xml',
  };
}

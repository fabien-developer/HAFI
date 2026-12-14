import type { MetadataRoute } from 'next';
import { supabaseServer } from '@/lib/supabase-server';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://hafi-opal.vercel.app';
  const sb = supabaseServer();

  const { data: listings } = await sb
    .from('listings')
    .select('slug, published_at')
    .eq('status', 'approved');

  const listingUrls = (listings ?? []).map((l) => ({
    url: `${baseUrl}/listings/${l.slug}`,
    lastModified: l.published_at ? new Date(l.published_at) : new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/housing`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/restaurants`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/privacy`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
    ...listingUrls,
  ];
}

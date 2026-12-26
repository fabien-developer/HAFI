'use client';
import { BackButton } from '@/components/back-button';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { HafiAds } from '@/components/hafi-ads';
import { supabase } from '@/lib/supabase';
import { PageBanner } from '@/components/page-banner';
import { ListingCard } from '@/components/listing-card';
import { SearchBar } from '@/components/search-bar';

export default function RestaurantsPage() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const { data: listings } = await supabase
        .from('listings')
        .select('id, slug, title, location, price, currency, listing_type, cuisine_type, is_featured, listing_images(url, is_cover)')
        .eq('listing_type', 'restaurant')
        .eq('status', 'approved')
        .order('is_featured', { ascending: false })
        .order('published_at', { ascending: false });
      setData(listings ?? []);
    })();
  }, []);

  return (
    <main className="bg-[#F3F6FF] min-h-screen pb-24">
      <HafiAds />
      <PageBanner
        title="Restaurants in Musanze"
        subtitle="Discover local restaurants, menus, and places to eat."
        imageUrl="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80"
        ctaText="Browse All"
        ctaHref="/restaurants"
      />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <Link href="/" className="text-sm font-semibold text-[#2457FF]">? <BackButton /></Link>
        <div className="mt-4 max-w-3xl"><SearchBar /></div>
        <p className="mt-4 text-gray-600">{data.length} restaurants</p>
        {data.length === 0 ? (
          <p className="mt-8 rounded-xl border-2 border-dashed p-10 text-center text-gray-500">Nta resitora yagaragara ubu.</p>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((l: any, i: number) => <ListingCard key={l.id} listing={l} index={i} />)}
          </div>
        )}
      </div>
    </main>
  );
}



'use client';
import { BackButton } from '@/components/back-button';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { HafiAds } from '@/components/hafi-ads';
import { supabase } from '@/lib/supabase';
import { PageBanner } from '@/components/page-banner';
import { ListingCard } from '@/components/listing-card';
import { SearchBar } from '@/components/search-bar';

export default function HousingPage() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const { data: listings } = await supabase
        .from('listings')
        .select('id, slug, title, location, price, currency, rent_period, listing_type, category, is_featured, listing_images(url, is_cover)')
        .eq('listing_type', 'housing')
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
        title="Housing in Musanze"
        subtitle="Find rooms, apartments, and houses for rent around you."
        imageUrl="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80"
        ctaText="Browse All"
        ctaHref="/housing"
      />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <Link href="/" className="text-sm font-semibold text-[#2457FF]">? <BackButton /></Link>
        <div className="mt-4 max-w-3xl"><SearchBar /></div>
        <p className="mt-4 text-gray-600">{data.length} listings</p>
        {data.length === 0 ? (
          <p className="mt-8 rounded-xl border-2 border-dashed p-10 text-center text-gray-500">Nta nzu yagaragara ubu.</p>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((l: any, i: number) => <ListingCard key={l.id} listing={l} index={i} />)}
          </div>
        )}
      </div>
    </main>
  );
}



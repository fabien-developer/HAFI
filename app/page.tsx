export const instant = false;

import Link from 'next/link';
import { supabaseServer } from '@/lib/supabase-server';
import { SearchBar } from '@/components/search-bar';
import { CategoryGrid } from '@/components/category-grid';
import { TrustBadges } from '@/components/trust-badges';
import { ListingCard } from '@/components/listing-card';

export default async function HomePage() {
  const sb = supabaseServer();
  const { data: featured } = await sb
    .from('listings')
    .select('id, slug, title, location, price, currency, rent_period, listing_type, is_featured, cuisine_type, listing_images(url, is_cover)')
    .eq('status', 'approved')
    .order('is_featured', { ascending: false })
    .order('published_at', { ascending: false })
    .limit(6);

  const listings = featured ?? [];

  return (
    <main className="min-h-screen bg-white">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-3xl font-black text-[#2457FF]">
            hafi<span className="text-[#FF6B00]">.</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 font-medium text-gray-600">
            <Link href="/housing" className="hover:text-[#2457FF] transition">Housing</Link>
            <Link href="/restaurants" className="hover:text-[#2457FF] transition">Restaurants</Link>
            <Link href="#about" className="hover:text-[#2457FF] transition">About Us</Link>
            <Link href="/contact" className="hover:text-[#2457FF] transition">Contact</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/provider/register" className="hidden md:block font-bold text-[#FF6B00] hover:text-orange-600 transition">
              Become a Provider
            </Link>
            <Link href="/settings" className="hidden sm:block rounded-full border border-gray-200 px-5 py-2 text-sm font-semibold text-[#101B3F] hover:border-[#2457FF] hover:text-[#2457FF] transition">
              Settings
            </Link>
            <Link href="/login" className="rounded-full bg-[#2457FF] px-6 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition">
              Log In
            </Link>
          </div>
        </div>
      </header>

      {/* HERO - ALIBABA STYLE */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F3F6FF] via-white to-[#FFF3E8]">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="text-center">
            <p className="inline-block rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#FF6B00] shadow-sm border border-orange-100">
              YOUR CITY. YOUR EVERYDAY. YOUR HAFI.
            </p>
            <h1 className="mt-6 text-4xl md:text-6xl font-black text-[#101B3F] leading-tight">
              Find anything, <span className="text-[#2457FF]">anywhere</span> in Musanze.
            </h1>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Housing, restaurants, and everyday possibilities — all in one trusted marketplace.
            </p>

            {/* SEARCH BAR - Alibaba style */}
            <div className="mt-10 max-w-3xl mx-auto">
              <SearchBar />
            </div>

            {/* Quick tags */}
            <div className="mt-5 flex flex-wrap justify-center gap-2 text-xs">
              <span className="text-gray-500">Popular:</span>
              {['Apartment', 'Room', 'Restaurant', 'Cuisine', 'Musanze'].map((tag) => (
                <Link key={tag} href={`/search?q=${tag}`} className="rounded-full border border-gray-200 bg-white px-3 py-1 text-gray-600 hover:border-[#2457FF] hover:text-[#2457FF]">
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-[#101B3F]">Browse Categories</h2>
              <p className="text-sm text-gray-500 mt-1">What are you looking for today?</p>
            </div>
            <Link href="/housing" className="text-sm font-bold text-[#2457FF] hover:underline">See all ?</Link>
          </div>
          <CategoryGrid />
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <section className="py-12 bg-[#F3F6FF]">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-[#101B3F]">Featured on HAFI</h2>
              <p className="text-sm text-gray-500 mt-1">Top verified listings, hand-picked for you.</p>
            </div>
            <Link href="/housing" className="text-sm font-bold text-[#2457FF] hover:underline">View all ?</Link>
          </div>

          {listings.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed p-12 text-center bg-white">
              <p className="text-gray-500">Nta listings zirahari. Be the first to add one!</p>
              <Link href="/provider/register" className="mt-4 inline-block rounded-lg bg-[#FF6B00] px-6 py-2.5 font-bold text-white">Become a Provider</Link>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {listings.map((l: any, i: number) => (
                <ListingCard key={l.id} listing={l} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-black text-[#101B3F]">Why trust HAFI?</h2>
            <p className="text-sm text-gray-500 mt-1">Built for Musanze with safety and simplicity.</p>
          </div>
          <TrustBadges />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#101B3F]" id="about">
        <div className="mx-auto max-w-4xl px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-black mb-4">Are you a property or restaurant owner?</h2>
          <p className="text-gray-300 text-lg mb-8">Reach thousands of customers in Musanze. It's fast, easy, and secure.</p>
          <Link href="/provider/register" className="inline-block rounded-full bg-[#FF6B00] px-10 py-4 font-bold text-white hover:bg-orange-600 transition shadow-lg shadow-orange-500/30">
            Register as a Provider
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-50 border-t border-gray-200 py-10">
        <div className="mx-auto max-w-7xl px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <Link href="/" className="text-3xl font-black text-[#2457FF]">
              hafi<span className="text-[#FF6B00]">.</span>
            </Link>
            <p className="mt-2 text-sm text-gray-500">Your city. Your everyday. Your HAFI.</p>
          </div>
          <div className="flex gap-6 text-sm font-medium text-gray-500">
            <Link href="/housing" className="hover:text-[#2457FF]">Housing</Link>
            <Link href="/restaurants" className="hover:text-[#2457FF]">Restaurants</Link>
            <Link href="/privacy" className="hover:text-[#2457FF]">Privacy</Link>
            <Link href="/terms" className="hover:text-[#2457FF]">Terms</Link>
            <Link href="/contact" className="hover:text-[#2457FF]">Contact</Link>
          </div>
          <p className="text-sm text-gray-400">© 2026 HAFI. All rights reserved.</p>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href="https://wa.me/250790806713"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-500/40 hover:scale-110 transition-all"
        aria-label="Contact us on WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="h-8 w-8 fill-current">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </main>
  );
}


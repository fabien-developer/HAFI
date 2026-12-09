export const instant = false;import Link from 'next/link';
import { supabaseServer } from '@/lib/supabase-server';

export default async function HomePage() {
  const sb = supabaseServer();
  
  // Tuzagerageza kuzana listings 3 zishya zemejwe (niba zihari)
  const { data: recentListings } = await sb
    .from('listings')
    .select('id, slug, title, location, price, currency, listing_images(url, is_cover)')
    .eq('status', 'approved')
    .order('published_at', { ascending: false })
    .limit(3);

  return (
    <main className="min-h-screen bg-[#F3F6FF]">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-3xl font-black text-[#2457FF]">
            hafi<span className="text-[#FF6B00]">.</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 font-medium text-gray-600">
            <Link href="/housing" className="hover:text-[#2457FF]">Housing</Link>
            <Link href="/restaurants" className="hover:text-[#2457FF]">Restaurants</Link>
            <Link href="#about" className="hover:text-[#2457FF]">About Us</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/provider/register" className="hidden md:block font-semibold text-[#FF6B00] hover:underline">
              Become a Provider
            </Link>
            <Link href="/login" className="rounded-full bg-[#2457FF] px-6 py-2.5 font-semibold text-white hover:bg-blue-700 transition">
              Log In
            </Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="inline-block rounded-full bg-[#FFF3E8] px-4 py-1.5 text-sm font-bold text-[#FF6B00] mb-6">
              Starting in Musanze, Rwanda 🇷🇼
            </p>
            <h1 className="text-5xl md:text-6xl font-black text-[#101B3F] leading-tight">
              Life is easier when everything is <span className="text-[#2457FF]">closer.</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600">
              Find your next home or discover amazing restaurants around you. Browse freely. No account required.
            </p>
            
            {/* Fake Search Bar ya Professional Look */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3 bg-white p-2 rounded-2xl shadow-lg border border-gray-100">
              <input 
                type="text" 
                placeholder="Search for houses, apartments, restaurants..." 
                className="flex-1 rounded-xl border-none bg-gray-50 px-4 py-3 text-gray-700 outline-none focus:ring-2 focus:ring-[#2457FF]"
              />
              <button className="rounded-xl bg-[#2457FF] px-8 py-3 font-bold text-white hover:bg-blue-700 transition">
                Search
              </button>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Beautiful home" 
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-sm font-medium opacity-90">Featured Property</p>
              <p className="text-2xl font-bold">Modern Apartments in Musanze</p>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="py-20 bg-[#F3F6FF]">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-black text-[#101B3F] text-center mb-12">What are you looking for?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/housing" className="group relative h-80 rounded-3xl overflow-hidden shadow-lg">
              <img src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Rooms" className="h-full w-full object-cover transition group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold">Rooms & Apartments</h3>
                <p className="text-sm opacity-90 mt-1">Find your perfect space</p>
              </div>
            </Link>
            <Link href="/housing" className="group relative h-80 rounded-3xl overflow-hidden shadow-lg">
              <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Houses" className="h-full w-full object-cover transition group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold">Family Houses</h3>
                <p className="text-sm opacity-90 mt-1">Spacious homes for rent</p>
              </div>
            </Link>
            <Link href="/restaurants" className="group relative h-80 rounded-3xl overflow-hidden shadow-lg">
              <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Restaurants" className="h-full w-full object-cover transition group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold">Restaurants</h3>
                <p className="text-sm opacity-90 mt-1">Discover local food</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* RECENT LISTINGS (IZA MURI DATABASE) */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-black text-[#101B3F]">Recently Added</h2>
              <p className="text-gray-500 mt-2">Check out the latest verified listings on HAFI.</p>
            </div>
            <Link href="/housing" className="hidden sm:block font-bold text-[#2457FF] hover:underline">
              View all →
            </Link>
          </div>

          {!recentListings || recentListings.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-gray-200 p-12 text-center">
              <p className="text-gray-500 text-lg">No listings yet. Be the first to add one!</p>
              <Link href="/provider/register" className="mt-4 inline-block rounded-lg bg-[#FF6B00] px-6 py-2.5 font-bold text-white">
                Become a Provider
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {recentListings.map((l: any) => {
                const cover = l.listing_images?.find((i: any) => i.is_cover) ?? l.listing_images?.[0];
                return (
                  <Link key={l.id} href={`/listings/${l.slug}`} className="group rounded-2xl border border-gray-100 bg-white overflow-hidden shadow-sm hover:shadow-xl transition">
                    <div className="aspect-[4/3] bg-gray-100 relative overflow-hidden">
                      {cover ? (
                        <img src={cover.url} alt={l.title} className="h-full w-full object-cover transition group-hover:scale-105" />
                      ) : (
                        <div className="flex h-full items-center justify-center text-gray-400">No image</div>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-lg text-[#101B3F] line-clamp-1">{l.title}</h3>
                      <p className="text-sm text-gray-500 mt-1">📍 {l.location}</p>
                      <p className="mt-3 font-bold text-[#2457FF] text-xl">
                        {Number(l.price).toLocaleString()} {l.currency}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 bg-[#101B3F] text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-black mb-4">How HAFI Works</h2>
          <p className="text-gray-400 mb-16 max-w-2xl mx-auto">Getting your next home or finding a place to eat is just 3 steps away.</p>
          
          <div className="grid md:grid-cols-3 gap-10">
            <div>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#2457FF] text-2xl font-black mb-6">1</div>
              <h3 className="text-xl font-bold mb-2">Search & Discover</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Browse through verified houses, apartments, and restaurants in Musanze.</p>
            </div>
            <div>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FF6B00] text-2xl font-black mb-6">2</div>
              <h3 className="text-xl font-bold mb-2">Review Details</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Check photos, prices, and locations. Everything you need is clearly listed.</p>
            </div>
            <div>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFD43B] text-[#101B3F] text-2xl font-black mb-6">3</div>
              <h3 className="text-xl font-bold mb-2">Contact Directly</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Call or WhatsApp the property owner or restaurant directly. No middlemen.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-24 bg-white" id="about">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-4xl font-black text-[#101B3F] mb-6">Are you a property owner or restaurant?</h2>
          <p className="text-lg text-gray-600 mb-10">
            Join HAFI today to list your property or restaurant and reach thousands of potential customers in Musanze. It's fast, easy, and secure.
          </p>
          <Link href="/provider/register" className="inline-block rounded-full bg-[#FF6B00] px-10 py-4 text-lg font-bold text-white hover:bg-orange-600 transition shadow-lg shadow-orange-500/30">
            Register as a Provider
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-50 border-t border-gray-200 py-12">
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
            <Link href="/login" className="hover:text-[#2457FF]">Log In</Link>
          </div>
          <p className="text-sm text-gray-400">© 2026 HAFI. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
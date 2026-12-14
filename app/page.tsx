export const instant = false;

import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white relative">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-3xl font-black text-[#2457FF]">
            hafi<span className="text-[#FF6B00]">.</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 font-medium text-gray-600">
            <Link href="/housing" prefetch className="hover:text-[#2457FF] transition">Housing</Link>
            <Link href="/restaurants" prefetch className="hover:text-[#2457FF] transition">Restaurants</Link>
            <Link href="#about" className="hover:text-[#2457FF] transition">About Us</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/provider/register" className="hidden md:block font-bold text-[#FF6B00] hover:text-orange-600 transition">
              Become a Provider
            </Link>
            
            {/* BUTO NSHYA YA SETTINGS NA LOGIN */}
            <div className="flex items-center gap-2">
              <Link href="/settings" className="hidden sm:block rounded-full border border-gray-200 px-5 py-2 font-semibold text-[#101B3F] hover:border-[#2457FF] hover:text-[#2457FF] transition">
                Settings
              </Link>
              <Link href="/login" className="rounded-full bg-[#2457FF] px-6 py-2 font-semibold text-white hover:bg-blue-700 transition">
                Log In
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#F3F6FF]">
        <div className="mx-auto max-w-7xl px-4 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="inline-block rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#FF6B00] mb-6 shadow-sm border border-orange-100">
              YOUR CITY. YOUR EVERYDAY. YOUR HAFI.
            </p>
            <h1 className="text-5xl md:text-6xl font-black text-[#101B3F] leading-tight">
              Life is easier when everything is <span className="text-[#2457FF]">closer.</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 max-w-lg">
              Find your next home, discover amazing restaurants, and explore everyday possibilities all in one place.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/housing" prefetch className="rounded-full bg-[#2457FF] px-8 py-3 font-bold text-white hover:bg-blue-700 transition shadow-lg shadow-blue-500/30">
                Explore HAFI
              </Link>
              <Link href="/signup" className="rounded-full bg-white px-8 py-3 font-bold text-[#101B3F] border border-gray-200 hover:border-[#2457FF] hover:text-[#2457FF] transition">
                Discover more
              </Link>
            </div>
            <p className="mt-4 text-sm text-gray-500 font-medium">
              ðŸ“ Starting in Musanze, Rwanda. Browse freely. No account required.
            </p>
          </div>
          
          <div className="relative h-[350px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Modern Home in Musanze" 
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101B3F]/80 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-sm font-semibold opacity-90">STARTING HERE</p>
              <p className="text-2xl font-bold">Musanze, Rwanda</p>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST / STATS SECTION */}
      <section className="border-b border-gray-100 bg-white py-10">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-black text-[#2457FF]">500+</p>
              <p className="mt-1 text-sm font-semibold text-gray-500">Happy Users</p>
            </div>
            <div>
              <p className="text-4xl font-black text-[#FF6B00]">100+</p>
              <p className="mt-1 text-sm font-semibold text-gray-500">Verified Listings</p>
            </div>
            <div>
              <p className="text-4xl font-black text-[#2457FF]">50+</p>
              <p className="mt-1 text-sm font-semibold text-gray-500">Trusted Providers</p>
            </div>
            <div>
              <p className="text-4xl font-black text-[#FFD43B]">4.9/5</p>
              <p className="mt-1 text-sm font-semibold text-gray-500">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-20 bg-[#F3F6FF]">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-[#101B3F]">What are you looking for today?</h2>
            <p className="mt-2 text-gray-500">Everything you need in Musanze, just a click away.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Link href="/housing" prefetch className="group relative h-96 rounded-3xl overflow-hidden shadow-xl block">
              <img src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Housing" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101B3F]/90 via-[#101B3F]/30 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-[#FF6B00] text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-3">01 / HOUSING</div>
                <h3 className="text-3xl font-bold text-white">Find a home.</h3>
                <p className="text-gray-200 mt-2">Explore rooms, apartments, and houses for rent around you.</p>
              </div>
            </Link>

            <Link href="/restaurants" prefetch className="group relative h-96 rounded-3xl overflow-hidden shadow-xl block">
              <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Restaurants" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2457FF]/90 via-[#2457FF]/30 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-[#FFD43B] text-[#101B3F] text-xs font-bold px-3 py-1 rounded-full inline-block mb-3">02 / FOOD</div>
                <h3 className="text-3xl font-bold text-white">Find food.</h3>
                <p className="text-gray-200 mt-2">Discover local restaurants, menus, and places to eat in Musanze.</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-[#101B3F]">What our users say</h2>
            <p className="mt-2 text-gray-500">Trusted by students, families, and business owners in Musanze.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
              <div className="text-[#FFD43B] text-xl mb-4">â˜…â˜…â˜…â˜…â˜…</div>
              <p className="text-gray-700 italic">"Finding a house in Musanze used to be so hard. HAFI made it so easy. I found my apartment in just 2 days!"</p>
              <div className="mt-6 flex items-center gap-3">
                <img src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="User" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-[#101B3F] text-sm">Aline U.</p>
                  <p className="text-xs text-gray-500">Student</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
              <div className="text-[#FFD43B] text-xl mb-4">â˜…â˜…â˜…â˜…â˜…</div>
              <p className="text-gray-700 italic">"Listing my restaurant on HAFI brought me so many new customers. The process was very professional."</p>
              <div className="mt-6 flex items-center gap-3">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="User" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-[#101B3F] text-sm">Jean Claude M.</p>
                  <p className="text-xs text-gray-500">Restaurant Owner</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
              <div className="text-[#FFD43B] text-xl mb-4">â˜…â˜…â˜…â˜…â˜…</div>
              <p className="text-gray-700 italic">"I love how clean and simple the website is. You can browse without creating an account. Very convenient!"</p>
              <div className="mt-6 flex items-center gap-3">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="User" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-[#101B3F] text-sm">David K.</p>
                  <p className="text-xs text-gray-500">Resident</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section className="py-24 bg-[#101B3F] text-white" id="about">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-black mb-6">About HAFI</h2>
          <p className="text-lg text-gray-300 leading-relaxed mb-8">
            HAFI is an everyday-life marketplace platform connecting people with housing and restaurants around them. 
            We aim to make it easier for everyone, especially students, to discover housing and restaurants in one place.
          </p>
          <div className="grid sm:grid-cols-3 gap-6 mt-12">
            <div className="bg-white/10 p-6 rounded-2xl border border-white/20">
              <h3 className="font-bold text-white text-lg mb-2">Verified Listings</h3>
              <p className="text-sm text-gray-300">Every provider and listing is reviewed by our team before going public.</p>
            </div>
            <div className="bg-white/10 p-6 rounded-2xl border border-white/20">
              <h3 className="font-bold text-white text-lg mb-2">Direct Contact</h3>
              <p className="text-sm text-gray-300">Talk directly to property owners and restaurant managers. No middlemen.</p>
            </div>
            <div className="bg-white/10 p-6 rounded-2xl border border-white/20">
              <h3 className="font-bold text-white text-lg mb-2">Built for Musanze</h3>
              <p className="text-sm text-gray-300">We are starting locally to build a strong and trusted community.</p>
            </div>
          </div>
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
            <Link href="/housing" prefetch className="hover:text-[#2457FF]">Housing</Link>
            <Link href="/restaurants" prefetch className="hover:text-[#2457FF]">Restaurants</Link>
            <Link href="/provider/register" className="hover:text-[#2457FF]">Become a Provider</Link>
          </div>
          <p className="text-sm text-gray-400">Â© 2026 HAFI. All rights reserved.</p>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a 
        href="https://wa.me/250788000000" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-500/40 hover:scale-110 hover:bg-[#20bd5a] transition-all duration-300"
        aria-label="Contact us on WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="h-8 w-8 fill-current">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>
    </main>
  );
}

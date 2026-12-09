export const instant = false;

import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-3xl font-black text-[#2457FF]">
            hafi<span className="text-[#FF6B00]">.</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 font-medium text-gray-600">
            <Link href="/housing" className="hover:text-[#2457FF] transition">Housing</Link>
            <Link href="/restaurants" className="hover:text-[#2457FF] transition">Restaurants</Link>
            <Link href="#about" className="hover:text-[#2457FF] transition">About Us</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/provider/register" className="hidden md:block font-bold text-[#FF6B00] hover:text-orange-600 transition">
              Become a Provider
            </Link>
            <Link href="/login" className="rounded-full bg-[#2457FF] px-6 py-2.5 font-semibold text-white hover:bg-blue-700 transition">
              Log In
            </Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION (Amagambo y'umwimerere + Ifoto) */}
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
              <Link href="/housing" className="rounded-full bg-[#2457FF] px-8 py-3 font-bold text-white hover:bg-blue-700 transition shadow-lg shadow-blue-500/30">
                Explore HAFI
              </Link>
              <Link href="/signup" className="rounded-full bg-white px-8 py-3 font-bold text-[#101B3F] border border-gray-200 hover:border-[#2457FF] hover:text-[#2457FF] transition">
                Discover more
              </Link>
            </div>
            <p className="mt-4 text-sm text-gray-500 font-medium">
              📍 Starting in Musanze, Rwanda. Browse freely. No account required.
            </p>
          </div>
          
          {/* Ifoto nziza y'Inzu (Hero) */}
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

      {/* CATEGORIES (Housing na Restaurants nk'uko byari bimeze mbere, gusa bifite amafoto) */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-[#101B3F]">What are you looking for today?</h2>
            <p className="mt-2 text-gray-500">Everything you need in Musanze, just a click away.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Housing Section */}
            <Link href="/housing" className="group relative h-96 rounded-3xl overflow-hidden shadow-xl block">
              <img src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Housing" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101B3F]/90 via-[#101B3F]/30 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-[#FF6B00] text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-3">01 / HOUSING</div>
                <h3 className="text-3xl font-bold text-white">Find a home.</h3>
                <p className="text-gray-200 mt-2">Explore rooms, apartments, and houses for rent around you.</p>
              </div>
            </Link>

            {/* Restaurants Section */}
            <Link href="/restaurants" className="group relative h-96 rounded-3xl overflow-hidden shadow-xl block">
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

      {/* ABOUT US SECTION */}
      <section className="py-24 bg-[#F3F6FF]" id="about">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-black text-[#101B3F] mb-6">About HAFI</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            HAFI is an everyday-life marketplace platform connecting people with housing and restaurants around them. 
            We aim to make it easier for everyone, especially students, to discover housing and restaurants in one place.
          </p>
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-[#2457FF] text-lg mb-2">Verified Listings</h3>
              <p className="text-sm text-gray-500">Every provider and listing is reviewed by our team before going public.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-[#FF6B00] text-lg mb-2">Direct Contact</h3>
              <p className="text-sm text-gray-500">Talk directly to property owners and restaurant managers. No middlemen.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-[#101B3F] text-lg mb-2">Built for Musanze</h3>
              <p className="text-sm text-gray-500">We are starting locally to build a strong and trusted community.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROVIDER REGISTRATION SECTION */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="rounded-3xl bg-[#101B3F] overflow-hidden flex flex-col md:flex-row shadow-2xl">
            <div className="p-10 md:p-16 md:w-1/2 flex flex-col justify-center">
              <h2 className="text-3xl md:text-4xl font-black text-white leading-tight mb-4">
                Are you a property owner or restaurant owner?
              </h2>
              <p className="text-gray-300 mb-8 text-lg">
                Join HAFI today to list your property or restaurant and reach thousands of potential customers in Musanze.
              </p>
              <div>
                <Link href="/provider/register" className="inline-block rounded-full bg-[#FF6B00] px-8 py-3 font-bold text-white hover:bg-orange-600 transition shadow-lg shadow-orange-500/30">
                  Become a Provider
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 h-64 md:h-auto relative">
              <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Provider meeting" className="absolute inset-0 w-full h-full object-cover" />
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
            <Link href="/housing" className="hover:text-[#2457FF]">Housing</Link>
            <Link href="/restaurants" className="hover:text-[#2457FF]">Restaurants</Link>
            <Link href="/provider/register" className="hover:text-[#2457FF]">Become a Provider</Link>
          </div>
          <p className="text-sm text-gray-400">© 2026 HAFI. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
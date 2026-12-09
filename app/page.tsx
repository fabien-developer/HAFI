
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const categories = [
  {
    name: "Find a home",
    subtitle: "Rooms, apartments & houses",
    icon: "🏡",
    color: "bg-[#FFF0E3]",
    tag: "HOUSING",
    href: "#housing",
  },
  {
    name: "Explore food",
    subtitle: "Restaurants, menus & local food",
    icon: "🍔",
    color: "bg-[#E8F0FF]",
    tag: "FOOD & DINING",
    href: "#food",
  },
];

export default function Home() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function loadUser() {
      const { data } = await supabase.auth.getSession();

      if (mounted) {
        setUserEmail(data.session?.user.email ?? null);
        setAuthLoading(false);
      }
    }

    loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setUserEmail(session?.user.email ?? null);
        setAuthLoading(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleLogout() {
    setLoggingOut(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      alert(error.message);
      setLoggingOut(false);
      return;
    }

    window.location.href = "/login";
  }

  async function handleSwitchAccount() {
    setLoggingOut(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      alert(error.message);
      setLoggingOut(false);
      return;
    }

    window.location.href = "/login";
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F8FC] text-[#101B3F]">

      {/* ANNOUNCEMENT */}
      <div className="bg-[#101B3F] px-4 py-2 text-center text-xs font-semibold tracking-wide text-white sm:text-sm">
        Discover more. Live better.{" "}
        <span className="text-[#FFD43B]">
          Welcome to HAFI — Musanze, Rwanda.
        </span>
      </div>

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-10">

          <a
            href="/"
            className="shrink-0 text-3xl font-black tracking-tighter text-[#101B3F]"
          >
            HAFI<span className="text-[#FF6B00]">.</span>
          </a>

          <div className="hidden items-center gap-9 text-sm font-bold text-[#46516E] md:flex">
            <a href="#housing" className="hover:text-[#FF6B00]">
              Housing
            </a>
            <a href="#food" className="hover:text-[#FF6B00]">
              Restaurants
            </a>
            <a href="#about" className="hover:text-[#FF6B00]">
              About us
            </a>
          </div>

          <div className="flex items-center gap-3">

            <a
              href="/provider/register"
              className="hidden rounded-full bg-[#FF6B00] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-200 transition hover:bg-[#E95D00] sm:inline-flex"
            >
              Become a provider →
            </a>

            {!authLoading && !userEmail && (
              <div className="flex items-center gap-2">
                <a
                  href="/login"
                  className="rounded-full border border-[#2457FF] px-4 py-2.5 text-sm font-bold text-[#2457FF] hover:bg-[#F3F6FF]"
                >
                  Log In
                </a>

                <a
                  href="/signup"
                  className="hidden rounded-full bg-[#2457FF] px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700 sm:inline-flex"
                >
                  Sign Up
                </a>
              </div>
            )}

            {!authLoading && userEmail && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen(!menuOpen)}
                  aria-expanded={menuOpen}
                  className="flex items-center gap-2 rounded-full border border-[#E5EAF5] bg-white px-3 py-2.5 transition hover:bg-[#F3F6FF]"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2457FF] text-sm font-black text-white">
                    {userEmail.charAt(0).toUpperCase()}
                  </span>

                  <span className="hidden max-w-32 truncate text-sm font-bold text-[#101B3F] sm:block">
                    {userEmail}
                  </span>

                  <span className="text-xs text-[#59647D]">
                    {menuOpen ? "▲" : "▼"}
                  </span>
                </button>

                {menuOpen && (
                  <>
                    <button
                      type="button"
                      aria-label="Close account menu"
                      onClick={() => setMenuOpen(false)}
                      className="fixed inset-0 z-40 cursor-default"
                    />

                    <div className="absolute right-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-2xl border border-[#E5EAF5] bg-white p-2 shadow-2xl">

                      <div className="border-b border-[#E5EAF5] px-3 py-3">
                        <p className="text-xs font-semibold text-[#59647D]">
                          SIGNED IN AS
                        </p>
                        <p className="mt-1 break-all text-sm font-bold text-[#101B3F]">
                          {userEmail}
                        </p>
                      </div>

                      <a
                        href="/account"
                        onClick={() => setMenuOpen(false)}
                        className="mt-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#101B3F] hover:bg-[#F3F6FF]"
                      >
                        <span>👤</span>
                        My Account
                      </a>

                      <button
                        type="button"
                        onClick={handleSwitchAccount}
                        disabled={loggingOut}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-[#101B3F] hover:bg-[#F3F6FF] disabled:opacity-50"
                      >
                        <span>🔄</span>
                        {loggingOut ? "Switching..." : "Switch Account"}
                      </button>

                      <div className="my-1 border-t border-[#E5EAF5]" />

                      <button
                        type="button"
                        onClick={handleLogout}
                        disabled={loggingOut}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        <span>↪</span>
                        {loggingOut ? "Logging out..." : "Log Out"}
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {authLoading && (
              <div className="h-10 w-20 animate-pulse rounded-full bg-[#F3F6FF]" />
            )}
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative bg-gradient-to-br from-[#EEF2FF] via-white to-[#FFF0E3] px-5 py-20 lg:px-10 lg:py-28">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#FFD43B]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[#2457FF]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2457FF]/15 bg-white px-4 py-2 text-sm font-bold text-[#2457FF] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#FF6B00]" />
              YOUR CITY. YOUR EVERYDAY. YOUR HAFI.
            </div>

            <h1 className="mt-8 text-5xl font-black leading-[1.05] tracking-tight text-[#101B3F] sm:text-6xl lg:text-7xl">
              Life is easier
              <br />
              when everything
              <br />
              is <span className="text-[#FF6B00]">closer.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-[#59647D]">
              Find your next home. Discover amazing restaurants.
              Explore everyday possibilities, all in one place.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#discover" className="rounded-full bg-[#FF6B00] px-8 py-4 font-bold text-white shadow-xl shadow-orange-200 transition hover:-translate-y-1 hover:bg-[#E95D00]">
                Explore HAFI →
              </a>
              <a href="#about" className="rounded-full border-2 border-[#2457FF] bg-white px-8 py-4 font-bold text-[#2457FF] transition hover:bg-[#2457FF] hover:text-white">
                Discover more
              </a>
            </div>

            <div className="mt-10 flex items-center gap-3 text-sm font-semibold text-[#59647D]">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DFF5E8] text-lg text-green-700">✓</span>
              Browse freely. No account required.
            </div>
          </div>

          {/* DISCOVERY PANEL */}
          <div className="relative">
            <div className="rounded-[2.5rem] bg-[#101B3F] p-6 shadow-2xl shadow-blue-900/20 sm:p-9">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[0.25em] text-blue-200">DISCOVER WITH</p>
                  <p className="mt-1 text-3xl font-black text-white">HAFI<span className="text-[#FF6B00]">.</span></p>
                </div>
                <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-[#FFD43B]">📍 MUSANZE</span>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <a href="#housing" className="group rounded-3xl bg-[#FF6B00] p-5 transition hover:-translate-y-1 hover:shadow-xl sm:p-7">
                  <span className="text-5xl">🏡</span>
                  <p className="mt-10 text-xs font-black tracking-widest text-white/80">01 / HOUSING</p>
                  <p className="mt-2 text-2xl font-black text-white">Find home.</p>
                  <p className="mt-2 text-sm text-white/80">Explore places to live.</p>
                </a>

                <a href="#food" className="group rounded-3xl bg-[#2457FF] p-5 transition hover:-translate-y-1 hover:shadow-xl sm:p-7">
                  <span className="text-5xl">🍔</span>
                  <p className="mt-10 text-xs font-black tracking-widest text-white/80">02 / FOOD</p>
                  <p className="mt-2 text-2xl font-black text-white">Find food.</p>
                  <p className="mt-2 text-sm text-white/80">Explore local restaurants.</p>
                </a>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#FFD43B] p-5">
                <div>
                  <p className="text-xs font-black tracking-widest text-[#101B3F]/60">STARTING HERE</p>
                  <p className="mt-1 text-xl font-black text-[#101B3F]">Musanze, Rwanda 🇷🇼</p>
                </div>
                <span className="text-3xl">✦</span>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-3 hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-xl sm:block">
              <p className="text-xs font-bold text-[#2457FF]">ONE PLACE</p>
              <p className="mt-1 font-black text-[#101B3F]">More possibilities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* DISCOVERY CATEGORIES */}
      <section id="discover" className="px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-black tracking-[0.2em] text-[#FF6B00]">EXPLORE HAFI</p>
              <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
                What are you looking for?
              </h2>
            </div>
            <p className="max-w-md leading-7 text-[#59647D]">
              Two simple ways to make everyday life easier.
              Discover what's available around you.
            </p>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {categories.map((category) => (
              <a key={category.name} href={category.href} className="group overflow-hidden rounded-[2rem] border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div className={`flex min-h-64 items-center justify-center ${category.color}`}>
                  <span className="text-8xl transition duration-300 group-hover:scale-110">{category.icon}</span>
                </div>
                <div className="p-8">
                  <p className="text-xs font-black tracking-[0.2em] text-[#FF6B00]">{category.tag}</p>
                  <h3 className="mt-3 text-3xl font-black">{category.name}</h3>
                  <p className="mt-3 text-[#59647D]">{category.subtitle}</p>
                  <p className="mt-7 font-black text-[#2457FF] group-hover:text-[#FF6B00]">
                    Explore now →
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* HOUSING */}
      <section id="housing" className="overflow-hidden bg-[#FFF0E3] px-5 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <span className="rounded-full bg-[#FF6B00] px-4 py-2 text-xs font-black tracking-widest text-white">HOUSING DISCOVERY</span>
            <h2 className="mt-7 text-4xl font-black leading-tight sm:text-5xl">
              Your next home
              <br />
              <span className="text-[#FF6B00]">starts here.</span>
            </h2>
            <p className="mt-6 max-w-lg leading-8 text-[#59647D]">
              Discover rooms and houses around Musanze.
              Explore property photos, rental prices and locations,
              then contact property owners directly.
            </p>
            <ul className="mt-8 space-y-4 font-semibold text-[#35415D]">
              <li>✓ Photos and property details</li>
              <li>✓ Rental prices and locations</li>
              <li>✓ Direct contact with property owners</li>
              <li>✓ HAFI-reviewed listings</li>
            </ul>
            <a href="/provider/register" className="mt-9 inline-block rounded-full bg-[#FF6B00] px-7 py-4 font-bold text-white shadow-lg shadow-orange-200 hover:bg-[#E95D00]">
              List a property →
            </a>
          </div>

          <div className="flex min-h-96 items-center justify-center rounded-[2.5rem] bg-gradient-to-br from-[#FFB36B] to-[#FF6B00] p-10">
            <div className="text-center">
              <span className="text-9xl">🏡</span>
              <p className="mt-8 text-3xl font-black text-white">A place to call home.</p>
              <p className="mt-3 font-medium text-white/85">Discover housing in Musanze.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOD */}
      <section id="food" className="overflow-hidden bg-[#E8F0FF] px-5 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div className="order-2 flex min-h-96 items-center justify-center rounded-[2.5rem] bg-gradient-to-br from-[#648CFF] to-[#2457FF] p-10 md:order-1">
            <div className="text-center">
              <span className="text-9xl">🍽️</span>
              <p className="mt-8 text-3xl font-black text-white">Discover great food.</p>
              <p className="mt-3 font-medium text-white/85">Explore restaurants around you.</p>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <span className="rounded-full bg-[#2457FF] px-4 py-2 text-xs font-black tracking-widest text-white">RESTAURANT DISCOVERY</span>
            <h2 className="mt-7 text-4xl font-black leading-tight sm:text-5xl">
              Good food.
              <br />
              <span className="text-[#2457FF]">Great discoveries.</span>
            </h2>
            <p className="mt-6 leading-8 text-[#59647D]">
              Find restaurants in Musanze, explore their menus,
              compare prices and contact them directly.
            </p>
            <ul className="mt-8 space-y-4 font-semibold text-[#35415D]">
              <li>✓ Discover local restaurants</li>
              <li>✓ View menus and prices</li>
              <li>✓ Find restaurant locations</li>
              <li>✓ Contact restaurants directly</li>
            </ul>
            <a href="/provider/register" className="mt-9 inline-block rounded-full bg-[#2457FF] px-7 py-4 font-bold text-white shadow-lg shadow-blue-200 hover:bg-[#1945DB]">
              List a restaurant →
            </a>
          </div>
        </div>
      </section>

      {/* PROVIDERS */}
      <section id="providers" className="px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#101B3F] px-7 py-16 text-center sm:px-16">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFD43B] text-3xl">✦</div>

          <p className="mt-7 text-sm font-black tracking-[0.2em] text-[#FFD43B]">
            GROW WITH HAFI
          </p>

          <h2 className="mx-auto mt-5 max-w-2xl text-4xl font-black text-white sm:text-5xl">
            Bring your business closer to people.
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-blue-100/70">
            Are you a property owner or restaurant owner in Musanze?
            Register your business with HAFI and reach more people.
            Every provider is reviewed before listings become public.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="/provider/register"
              className="inline-block rounded-full bg-[#FFD43B] px-8 py-4 font-black text-[#101B3F] transition hover:bg-white"
            >
              Get started as a provider →
            </a>

            <a
              href="/login"
              className="inline-block rounded-full border border-white/30 px-8 py-4 font-bold text-white transition hover:bg-white/10"
            >
              Already have an account? Log in
            </a>
          </div>

          <p className="mt-6 text-xs text-blue-100/50">
            Registration does not guarantee approval. HAFI reviews every provider before publication.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="about" className="bg-white px-5 py-10 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-3xl font-black tracking-tighter">HAFI<span className="text-[#FF6B00]">.</span></p>
            <p className="mt-2 text-sm text-[#59647D]">Everyday life, made easier.</p>
          </div>
          <div className="text-sm font-medium text-[#59647D]">
            <p>Starting in Musanze, Rwanda 🇷🇼</p>
            <p className="mt-2">
              © 2026 HAFI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

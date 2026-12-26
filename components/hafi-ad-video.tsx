'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const SCENES = [
  {
    id: 1,
    title: 'HAFI',
    subtitle: 'Your City. Your Everyday.',
    description: 'Find housing, restaurants, shops, and services in Musanze — all in one place.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80',
    ctaText: 'Explore Housing',
    ctaHref: '/housing',
    accent: '#2457FF',
  },
  {
    id: 2,
    title: 'HAFI',
    subtitle: 'Discover Restaurants',
    description: 'Local food, menus, and places to eat — right around you.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80',
    ctaText: 'Explore Restaurants',
    ctaHref: '/restaurants',
    accent: '#FF6B00',
  },
  {
    id: 3,
    title: 'HAFI',
    subtitle: 'Shops, Services & More',
    description: 'Salons, transport, repair, cleaning, photography, and more — all on HAFI.',
    image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=1600&q=80',
    ctaText: 'Become a Provider',
    ctaHref: '/provider/register',
    accent: '#FFD43B',
  },
];

export function HafiAdVideo({ variant = 'banner' }: { variant?: 'banner' | 'card' }) {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
    const start = Date.now();
    const duration = 5000;

    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      if (pct >= 100) {
        setCurrent((i) => (i + 1) % SCENES.length);
        setProgress(0);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [current]);

  const scene = SCENES[current];

  if (variant === 'card') {
    return (
      <div className="relative rounded-2xl overflow-hidden bg-black text-white shadow-xl h-72">
        <img src={scene.image} alt={scene.subtitle} className="absolute inset-0 h-full w-full object-cover opacity-60 transition-all duration-1000" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent"></div>
        <div className="absolute top-3 left-3 rounded-full bg-[#FF6B00] px-3 py-1 text-xs font-bold">HAFI Ads</div>
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-3xl font-black" style={{ color: scene.accent }}>{scene.title}</p>
          <p className="text-lg font-bold mt-1">{scene.subtitle}</p>
          <p className="text-xs text-gray-300 mt-1">{scene.description}</p>
          <Link href={scene.ctaHref} className="mt-2 inline-block rounded-full bg-white text-[#101B3F] px-4 py-1.5 text-xs font-bold">{scene.ctaText}</Link>
        </div>
        <div className="absolute top-0 left-0 right-0 h-1 bg-white/20">
          <div className="h-full bg-[#FF6B00] transition-all duration-100" style={{ width: `${progress}%` }}></div>
        </div>
      </div>
    );
  }

  return (
    <section className="relative overflow-hidden bg-black text-white">
      <div className="relative h-80 md:h-[500px] w-full">
        <img src={scene.image} alt={scene.subtitle} className="absolute inset-0 h-full w-full object-cover opacity-60 transition-all duration-1000" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-transparent"></div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 h-full flex flex-col justify-center">
          <span className="inline-block rounded-full bg-[#FF6B00] px-3 py-1 text-xs font-bold w-fit mb-3">HAFI Ads</span>
          <h2 className="text-5xl md:text-7xl font-black" style={{ color: scene.accent }}>{scene.title}</h2>
          <p className="text-2xl md:text-3xl font-black text-white mt-1">{scene.subtitle}</p>
          <p className="mt-3 text-gray-200 max-w-xl">{scene.description}</p>
          <Link href={scene.ctaHref} className="mt-6 inline-block rounded-full bg-white text-[#101B3F] px-8 py-3 font-bold w-fit hover:bg-gray-100 transition">
            {scene.ctaText}
          </Link>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
          <div className="h-full bg-[#FF6B00] transition-all duration-100" style={{ width: `${progress}%` }}></div>
        </div>
      </div>
    </section>
  );
}

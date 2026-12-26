'use client';
import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';

const ADS = [
  {
    id: 1,
    title: 'HAFI · Your City. Your Everyday.',
    subtitle: 'Find housing, restaurants, shops, and services in Musanze.',
    videoUrl: 'https://cdn.coverr.co/videos/coverr-a-modern-house-in-the-city-5244/1080p.mp4',
    ctaText: 'Explore HAFI',
    ctaHref: '/housing',
  },
  {
    id: 2,
    title: 'Become a Provider on HAFI',
    subtitle: 'List your property, restaurant, shop, or service today.',
    videoUrl: 'https://cdn.coverr.co/videos/coverr-a-chef-cooking-in-a-restaurant-5245/1080p.mp4',
    ctaText: 'Register Now',
    ctaHref: '/provider/register',
  },
  {
    id: 3,
    title: 'HAFI · Musanze Marketplace',
    subtitle: 'Everything you need, all in one place.',
    videoUrl: 'https://cdn.coverr.co/videos/coverr-a-woman-shop-5246/1080p.mp4',
    ctaText: 'Start Browsing',
    ctaHref: '/search',
  },
];

export function HafiAds({ variant = 'banner' }: { variant?: 'banner' | 'card' }) {
  const [current, setCurrent] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((i) => (i + 1) % ADS.length);
    }, 30000); // 30 seconds per ad
    return () => clearInterval(timer);
  }, []);

  const ad = ADS[current];

  if (variant === 'card') {
    return (
      <div className="rounded-2xl overflow-hidden border bg-black text-white shadow-lg">
        <div className="relative h-64 bg-black">
          <video
            ref={videoRef}
            key={ad.id}
            src={ad.videoUrl}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
          <div className="absolute top-3 left-3 rounded-full bg-[#FF6B00] px-3 py-1 text-xs font-bold">HAFI Ads</div>
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-lg font-black">{ad.title}</h3>
            <p className="text-xs text-gray-200 mt-1">{ad.subtitle}</p>
            <Link href={ad.ctaHref} className="mt-2 inline-block rounded-full bg-white text-[#101B3F] px-4 py-1.5 text-xs font-bold">
              {ad.ctaText}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="relative overflow-hidden bg-black text-white">
      <div className="relative h-72 md:h-96 w-full">
        <video
          key={ad.id}
          src={ad.videoUrl}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent"></div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 h-full flex flex-col justify-center">
          <span className="inline-block rounded-full bg-[#FF6B00] px-3 py-1 text-xs font-bold w-fit mb-3">HAFI Ads</span>
          <h2 className="text-2xl md:text-4xl font-black max-w-2xl">{ad.title}</h2>
          <p className="mt-2 text-gray-200 max-w-xl">{ad.subtitle}</p>
          <Link href={ad.ctaHref} className="mt-4 inline-block rounded-full bg-[#2457FF] px-8 py-3 font-bold w-fit hover:bg-blue-700 transition">
            {ad.ctaText}
          </Link>
        </div>
      </div>
    </section>
  );
}

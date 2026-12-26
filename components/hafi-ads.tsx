'use client';
import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';

const ADS = [
  {
    id: 1,
    title: 'HAFI · Your City. Your Everyday.',
    subtitle: 'Find housing, restaurants, shops, and services in Musanze.',
    videoUrl: 'https://videos.pexels.com/video-files/3773486/3773486-hd_1920_1080_30fps.mp4',
    posterUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    ctaText: 'Explore HAFI',
    ctaHref: '/housing',
  },
  {
    id: 2,
    title: 'Become a Provider on HAFI',
    subtitle: 'List your property, restaurant, shop, or service today.',
    videoUrl: 'https://videos.pexels.com/video-files/3195394/3195394-hd_1920_1080_25fps.mp4',
    posterUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
    ctaText: 'Register Now',
    ctaHref: '/provider/register',
  },
  {
    id: 3,
    title: 'HAFI · Musanze Marketplace',
    subtitle: 'Everything you need, all in one place.',
    videoUrl: 'https://videos.pexels.com/video-files/3773482/3773482-hd_1920_1080_30fps.mp4',
    posterUrl: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=1200&q=80',
    ctaText: 'Start Browsing',
    ctaHref: '/search',
  },
];

export function HafiAds({ variant = 'banner' }: { variant?: 'banner' | 'card' }) {
  const [current, setCurrent] = useState(0);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((i) => (i + 1) % ADS.length);
      setVideoError(false);
    }, 20000);
    return () => clearInterval(timer);
  }, []);

  const ad = ADS[current];

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [current]);

  function handleVideoEnd() {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }

  if (variant === 'card') {
    return (
      <div className="rounded-2xl overflow-hidden border bg-black text-white shadow-lg">
        <div className="relative h-64 bg-black">
          {!videoError ? (
            <video
              ref={videoRef}
              key={ad.id}
              src={ad.videoUrl}
              poster={ad.posterUrl}
              autoPlay
              muted
              loop
              playsInline
              onEnded={handleVideoEnd}
              onError={() => setVideoError(true)}
              className="h-full w-full object-cover opacity-80"
            />
          ) : (
            <img src={ad.posterUrl} alt={ad.title} className="h-full w-full object-cover opacity-80" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
          <div className="absolute top-3 left-3 rounded-full bg-[#FF6B00] px-3 py-1 text-xs font-bold">HAFI Ads</div>
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-lg font-black">{ad.title}</h3>
            <p className="text-xs text-gray-200 mt-1">{ad.subtitle}</p>
            <Link href={ad.ctaHref} className="mt-2 inline-block rounded-full bg-white text-[#101B3F] px-4 py-1.5 text-xs font-bold">{ad.ctaText}</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="relative overflow-hidden bg-black text-white">
      <div className="relative h-72 md:h-96 w-full">
        {!videoError ? (
          <video
            ref={videoRef}
            key={ad.id}
            src={ad.videoUrl}
            poster={ad.posterUrl}
            autoPlay
            muted
            loop
            playsInline
            onEnded={handleVideoEnd}
            onError={() => setVideoError(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-70"
          />
        ) : (
          <img src={ad.posterUrl} alt={ad.title} className="absolute inset-0 h-full w-full object-cover opacity-70" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent"></div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 h-full flex flex-col justify-center">
          <span className="inline-block rounded-full bg-[#FF6B00] px-3 py-1 text-xs font-bold w-fit mb-3">HAFI Ads</span>
          <h2 className="text-2xl md:text-4xl font-black max-w-2xl">{ad.title}</h2>
          <p className="mt-2 text-gray-200 max-w-xl">{ad.subtitle}</p>
          <Link href={ad.ctaHref} className="mt-4 inline-block rounded-full bg-[#2457FF] px-8 py-3 font-bold w-fit hover:bg-blue-700 transition">{ad.ctaText}</Link>
        </div>
      </div>
    </section>
  );
}

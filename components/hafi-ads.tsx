'use client';
import { HafiAdVideo } from '@/components/hafi-ad-video';

export function HafiAds({ variant = 'banner' }: { variant?: 'banner' | 'card' }) {
  return <HafiAdVideo variant={variant} />;
}

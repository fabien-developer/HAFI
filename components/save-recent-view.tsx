'use client';
import { useEffect } from 'react';

type Item = {
  slug: string;
  title: string;
  location: string;
  price: number;
  currency: string;
};

export function SaveRecentView(item: Item) {
  useEffect(() => {
    const raw = localStorage.getItem('hafi_recent');
    let arr: Item[] = [];
    try {
      arr = raw ? JSON.parse(raw) : [];
    } catch {}
    arr = [item, ...arr.filter((x) => x.slug !== item.slug)].slice(0, 10);
    localStorage.setItem('hafi_recent', JSON.stringify(arr));
  }, [item]);

  return null;
}

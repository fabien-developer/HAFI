'use client';
import { useEffect, useState } from 'react';

const activities = [
  'Aline y i Musanze yabitse Ineza Apartments',
  'Jean Claude yasabye booking kuri HAFI Restaurant',
  'Diane yarebye Apartment nshya i Cyuve',
  'Eric yabitse Room hafi ya Musanze Market',
  'Grace yasabye guhamagara kuri Modern House',
];

export function LiveActivity() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % activities.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="rounded-xl border border-orange-100 bg-orange-50 px-4 py-2 text-xs font-medium text-orange-700">
      <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-green-500"></span>
      {activities[index]}
    </div>
  );
}

import Link from 'next/link';
import { Icon } from '@/components/icon';

const categories = [
  { name: 'Housing', href: '/housing', color: 'bg-blue-50 text-blue-700', icon: 'housing' },
  { name: 'Restaurants', href: '/restaurants', color: 'bg-orange-50 text-orange-700', icon: 'restaurant' },
  { name: 'Shops', href: '/search?type=shop_owner', color: 'bg-pink-50 text-pink-700', icon: 'shop' },
  { name: 'Supermarkets', href: '/search?type=supermarket', color: 'bg-green-50 text-green-700', icon: 'supermarket' },
  { name: 'Salons', href: '/search?type=salon', color: 'bg-purple-50 text-purple-700', icon: 'salon' },
  { name: 'Transport', href: '/search?type=transport', color: 'bg-yellow-50 text-yellow-700', icon: 'transport' },
  { name: 'Repair', href: '/search?type=repair', color: 'bg-gray-50 text-gray-700', icon: 'repair' },
  { name: 'Cleaning', href: '/search?type=cleaning', color: 'bg-cyan-50 text-cyan-700', icon: 'cleaning' },
  { name: 'Photography', href: '/search?type=photography', color: 'bg-indigo-50 text-indigo-700', icon: 'photography' },
  { name: 'Catering', href: '/search?type=catering', color: 'bg-red-50 text-red-700', icon: 'catering' },
  { name: 'Bars', href: '/search?type=bar', color: 'bg-amber-50 text-amber-700', icon: 'bar' },
  { name: 'Gyms', href: '/search?type=gym', color: 'bg-emerald-50 text-emerald-700', icon: 'gym' },
  { name: 'Schools', href: '/search?type=school', color: 'bg-sky-50 text-sky-700', icon: 'school' },
  { name: 'Health', href: '/search?type=health', color: 'bg-rose-50 text-rose-700', icon: 'health' },
];

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
      {categories.map((c) => (
        <Link key={c.name} href={c.href} className={`rounded-2xl p-4 text-center transition hover:scale-105 ${c.color}`}>
          <span className="flex justify-center mb-1"><Icon name={c.icon} className="h-7 w-7" /></span>
          <span className="text-xs font-bold">{c.name}</span>
        </Link>
      ))}
    </div>
  );
}

import Link from 'next/link';

const categories = [
  { name: 'Rooms', icon: '🛏️', href: '/housing?category=room', color: 'bg-blue-50 text-blue-700' },
  { name: 'Apartments', icon: '🏢', href: '/housing?category=apartment', color: 'bg-indigo-50 text-indigo-700' },
  { name: 'Houses', icon: '🏠', href: '/housing?category=house', color: 'bg-green-50 text-green-700' },
  { name: 'Restaurants', icon: '🍽️', href: '/restaurants', color: 'bg-orange-50 text-orange-700' },
  { name: 'Food', icon: '🍔', href: '/restaurants', color: 'bg-red-50 text-red-700' },
  { name: 'Featured', icon: '⭐', href: '/housing', color: 'bg-yellow-50 text-yellow-700' },
];

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
      {categories.map((c) => (
        <Link
          key={c.name}
          href={c.href}
          className={`rounded-2xl p-5 text-center transition hover:scale-105 ${c.color}`}
        >
          <span className="block text-3xl mb-2">{c.icon}</span>
          <span className="text-sm font-bold">{c.name}</span>
        </Link>
      ))}
    </div>
  );
}

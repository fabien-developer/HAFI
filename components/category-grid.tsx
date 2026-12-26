import Link from 'next/link';

const categories = [
  { name: 'Housing', icon: '??', href: '/housing', color: 'bg-blue-50 text-blue-700' },
  { name: 'Restaurants', icon: '???', href: '/restaurants', color: 'bg-orange-50 text-orange-700' },
  { name: 'Shops', icon: '???', href: '/search?type=shop_owner', color: 'bg-pink-50 text-pink-700' },
  { name: 'Supermarkets', icon: '??', href: '/search?type=supermarket', color: 'bg-green-50 text-green-700' },
  { name: 'Salons', icon: '??', href: '/search?type=salon', color: 'bg-purple-50 text-purple-700' },
  { name: 'Transport', icon: '??', href: '/search?type=transport', color: 'bg-yellow-50 text-yellow-700' },
  { name: 'Repair', icon: '??', href: '/search?type=repair', color: 'bg-gray-50 text-gray-700' },
  { name: 'Cleaning', icon: '??', href: '/search?type=cleaning', color: 'bg-cyan-50 text-cyan-700' },
  { name: 'Photography', icon: '??', href: '/search?type=photography', color: 'bg-indigo-50 text-indigo-700' },
  { name: 'Catering', icon: '??', href: '/search?type=catering', color: 'bg-red-50 text-red-700' },
  { name: 'Bars', icon: '??', href: '/search?type=bar', color: 'bg-amber-50 text-amber-700' },
  { name: 'Gyms', icon: '??', href: '/search?type=gym', color: 'bg-emerald-50 text-emerald-700' },
  { name: 'Schools', icon: '??', href: '/search?type=school', color: 'bg-sky-50 text-sky-700' },
  { name: 'Health', icon: '??', href: '/search?type=health', color: 'bg-rose-50 text-rose-700' },
];

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
      {categories.map((c) => (
        <Link
          key={c.name}
          href={c.href}
          className={`rounded-2xl p-4 text-center transition hover:scale-105 ${c.color}`}
        >
          <span className="block text-2xl mb-1">{c.icon}</span>
          <span className="text-xs font-bold">{c.name}</span>
        </Link>
      ))}
    </div>
  );
}

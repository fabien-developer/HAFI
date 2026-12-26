import Link from 'next/link';

const categories = [
  {
    name: 'Housing',
    href: '/housing',
    color: 'bg-blue-50 text-blue-700',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5M5 9.5V21h14V9.5" />
      </svg>
    ),
  },
  {
    name: 'Restaurants',
    href: '/restaurants',
    color: 'bg-orange-50 text-orange-700',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 3v7a3 3 0 006 0V3M7 3v18M14 3v18M14 8h3a3 3 0 013 3v3a3 3 0 01-3 3h-3" />
      </svg>
    ),
  },
  {
    name: 'Shops',
    href: '/search?type=shop_owner',
    color: 'bg-pink-50 text-pink-700',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 9l1.5-5h15L21 9M4 9h16v11H4V9zM9 20v-6h6v6" />
      </svg>
    ),
  },
  {
    name: 'Supermarkets',
    href: '/search?type=supermarket',
    color: 'bg-green-50 text-green-700',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h2l2 12h11l2-8H6M9 20a1 1 0 100-2 1 1 0 000 2zM17 20a1 1 0 100-2 1 1 0 000 2z" />
      </svg>
    ),
  },
  {
    name: 'Salons',
    href: '/search?type=salon',
    color: 'bg-purple-50 text-purple-700',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 3l12 18M18 3L6 21M8 6a2 2 0 100 4 2 2 0 000-4zM16 14a2 2 0 100 4 2 2 0 000-4z" />
      </svg>
    ),
  },
  {
    name: 'Transport',
    href: '/search?type=transport',
    color: 'bg-yellow-50 text-yellow-700',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 16V8a2 2 0 012-2h10a2 2 0 012 2v8M3 16h18M6 19a1 1 0 100-2 1 1 0 000 2zM18 19a1 1 0 100-2 1 1 0 000 2zM9 6V4h6v2" />
      </svg>
    ),
  },
  {
    name: 'Repair',
    href: '/search?type=repair',
    color: 'bg-gray-50 text-gray-700',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.5 2.5-2.3-2.3 2.5-2.5z" />
      </svg>
    ),
  },
  {
    name: 'Cleaning',
    href: '/search?type=cleaning',
    color: 'bg-cyan-50 text-cyan-700',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 21V9l6-6 6 6v12M9 21v-6h6v6M12 3v6" />
      </svg>
    ),
  },
  {
    name: 'Photography',
    href: '/search?type=photography',
    color: 'bg-indigo-50 text-indigo-700',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h4l2-3h6l2 3h4v13H3V7zM12 17a4 4 0 100-8 4 4 0 000 8z" />
      </svg>
    ),
  },
  {
    name: 'Catering',
    href: '/search?type=catering',
    color: 'bg-red-50 text-red-700',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 18h16M6 18a6 6 0 0112 0M12 6v6" />
      </svg>
    ),
  },
  {
    name: 'Bars',
    href: '/search?type=bar',
    color: 'bg-amber-50 text-amber-700',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4h16l-8 9-8-9zM12 13v7M8 20h8" />
      </svg>
    ),
  },
  {
    name: 'Gyms',
    href: '/search?type=gym',
    color: 'bg-emerald-50 text-emerald-700',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12M4 12h2M18 12h2" />
      </svg>
    ),
  },
  {
    name: 'Schools',
    href: '/search?type=school',
    color: 'bg-sky-50 text-sky-700',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4L2 9l10 5 10-5-10-5zM6 11.5V17c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5" />
      </svg>
    ),
  },
  {
    name: 'Health',
    href: '/search?type=health',
    color: 'bg-rose-50 text-rose-700',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7-4.5-7-10a4 4 0 017-2 4 4 0 017 2c0 5.5-7 10-7 10zM12 9v6M9 12h6" />
      </svg>
    ),
  },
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
          <span className="flex justify-center mb-1">{c.icon}</span>
          <span className="text-xs font-bold">{c.name}</span>
        </Link>
      ))}
    </div>
  );
}

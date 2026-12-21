'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const tabs = [
  { name: 'Home', href: '/', icon: '??' },
  { name: 'Search', href: '/search', icon: '??' },
  { name: 'Saved', href: '/favorites', icon: '??' },
  { name: 'Messages', href: '/messages', icon: '??' },
  { name: 'Me', href: '/me', icon: '??' },
];

export function BottomTabBar() {
  const pathname = usePathname();

  if (pathname.startsWith('/admin') || pathname.startsWith('/provider') || pathname.startsWith('/login')) {
    return null;
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-200 bg-white/95 backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-around py-2">
        {tabs.map((t) => {
          const active = pathname === t.href || (t.href !== '/' && pathname.startsWith(t.href));
          return (
            <Link
              key={t.name}
              href={t.href}
              className={`flex flex-col items-center gap-0.5 px-4 py-1 text-[10px] font-bold transition ${
                active ? 'text-[#2457FF]' : 'text-gray-500'
              }`}
            >
              <span className="text-xl">{t.icon}</span>
              <span>{t.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

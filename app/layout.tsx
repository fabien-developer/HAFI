'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const links = [
    { name: 'Overview', href: '/admin' },
    { name: 'Providers', href: '/admin/providers' },
    { name: 'Listings', href: '/admin/listings' },
  ];

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push('/');
  }

  return (
    <div className="flex min-h-screen bg-[#F3F6FF]">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-gray-100">
          <Link href="/" className="text-2xl font-black text-[#2457FF]">
            hafi<span className="text-[#FF6B00]">.</span> <span className="text-sm font-medium text-gray-500">Admin</span>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`block rounded-lg px-4 py-3 font-semibold transition ${
                  isActive ? 'bg-[#2457FF] text-white' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className="w-full rounded-lg px-4 py-3 text-left font-semibold text-red-600 hover:bg-red-50 transition"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1">
        <div className="p-6 md:p-10">{children}</div>
      </main>
    </div>
  );
}
'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function BuyerDashboard() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
  }, []);

  return (
    <main className="min-h-screen bg-[#F3F6FF] p-8">
      <div className="mx-auto max-w-5xl">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black text-[#101B3F]">Welcome back!</h1>
            <p className="text-gray-600">{user?.email}</p>
          </div>
          <Link href="/" className="text-sm font-semibold text-[#2457FF] hover:underline">← Back to HAFI</Link>
        </header>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-[#101B3F] mb-4">My Messages</h2>
            <p className="text-gray-500 text-sm mb-6">Chat with property owners and restaurants you contacted.</p>
            <Link href="/messages" className="inline-block rounded-lg bg-[#2457FF] px-6 py-2 text-sm font-semibold text-white">View Inbox</Link>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-[#101B3F] mb-4">Saved Listings</h2>
            <p className="text-gray-500 text-sm mb-6">Houses and restaurants you saved for later.</p>
            <button className="inline-block rounded-lg bg-gray-100 px-6 py-2 text-sm font-semibold text-gray-600 cursor-not-allowed">Coming Soon</button>
          </div>
        </div>
      </div>
    </main>
  );
}
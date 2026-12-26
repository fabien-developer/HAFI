'use client';
import { BackButton } from '@/components/back-button';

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
      <div className="mx-auto max-w-6xl">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black text-[#101B3F]">Welcome back!</h1>
            <p className="text-gray-600">{user?.email}</p>
          </div>
          <Link href="/" className="text-sm font-semibold text-[#2457FF] hover:underline">â† <BackButton /></Link>
        </header>

        {/* Hano twahinduye grid ikaba 3 kugira ngo ibice bishyire kumurongo umwe */}
        <div className="grid md:grid-cols-3 gap-6">
          
          {/* 1. My Messages */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
            <h2 className="text-xl font-bold text-[#101B3F] mb-4">My Messages</h2>
            <p className="text-gray-500 text-sm mb-6 flex-1">Chat with property owners and restaurants you contacted.</p>
            <Link href="/messages" className="inline-block w-full text-center rounded-lg bg-[#2457FF] px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition">
              View Inbox
            </Link>
          </div>
          
          {/* 2. Saved Listings */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
            <h2 className="text-xl font-bold text-[#101B3F] mb-4">Saved Listings</h2>
            <p className="text-gray-500 text-sm mb-6 flex-1">Houses and restaurants you saved for later.</p>
            <button className="inline-block w-full text-center rounded-lg bg-gray-100 px-6 py-2.5 text-sm font-semibold text-gray-500 cursor-not-allowed">
              Coming Soon
            </button>
          </div>

          {/* 3. Give Feedback (IYI NSHYA) */}
          <Link href="/feedback" className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-[#FF6B00] transition group flex flex-col">
            <h2 className="text-xl font-bold text-[#101B3F] mb-4 group-hover:text-[#FF6B00]">Give Feedback</h2>
            <p className="text-gray-500 text-sm mb-6 flex-1">Have a comment, an idea, or want to appreciate us? Let us know!</p>
            <span className="inline-block w-full text-center rounded-lg bg-[#FF6B00] px-6 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 transition">
              Write Feedback
            </span>
          </Link>

        </div>
      </div>
    </main>
  );
}

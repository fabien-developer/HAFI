import fs from 'fs';
import { execSync } from 'child_process';

const ADMIN_EMAIL = 'irasoftfabien@gmail.com'; // Email yawe ya Admin

const files = {
  'app/layout.tsx': `import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HAFI - Your City. Your Everyday.",
  description: "Find your next home, discover amazing restaurants.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#F3F6FF] text-[#101B3F] antialiased">{children}</body>
    </html>
  );
}`,

  'app/admin/layout.tsx': `'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const SECRET_PIN = '2026';
  const ADMIN_EMAIL = '${ADMIN_EMAIL}';

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user || user.email !== ADMIN_EMAIL) {
        router.replace('/');
        return;
      }
      setIsAdmin(true);
      if (sessionStorage.getItem('admin_unlocked') === 'true') setIsUnlocked(true);
    })();
  }, [router]);

  function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    if (pin === SECRET_PIN) {
      sessionStorage.setItem('admin_unlocked', 'true');
      setIsUnlocked(true);
      setError('');
    } else {
      setError('PIN itari yo. Ongera ugerageze.');
      setPin('');
    }
  }

  async function handleLogout() {
    sessionStorage.removeItem('admin_unlocked');
    await supabase.auth.signOut();
    router.push('/');
  }

  if (isAdmin === null) return <div className="p-10 text-center font-bold">Checking Admin Access...</div>;

  if (!isUnlocked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#101B3F]">
        <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl">
          <h1 className="text-2xl font-black text-center text-[#101B3F]">Admin Security</h1>
          <p className="text-sm text-gray-500 mt-2 text-center mb-6">Enter your 4-digit PIN to access.</p>
          <form onSubmit={handleUnlock} className="space-y-4">
            <input type="password" maxLength={4} value={pin} onChange={(e) => setPin(e.target.value)} placeholder="••••" className="w-full text-center text-3xl tracking-widest rounded-xl border-2 border-gray-200 py-3 focus:border-[#2457FF] focus:outline-none" autoFocus />
            {error && <p className="text-sm text-red-600 text-center font-semibold">{error}</p>}
            <button type="submit" className="w-full rounded-xl bg-[#2457FF] py-3 font-bold text-white hover:bg-blue-700 transition">Unlock Dashboard</button>
          </form>
        </div>
      </div>
    );
  }

  const links = [
    { name: 'Overview', href: '/admin' },
    { name: 'Users', href: '/admin/users' },
    { name: 'Providers', href: '/admin/providers' },
    { name: 'Listings', href: '/admin/listings' },
    { name: 'Live Chats', href: '/admin/messages' },
  ];

  return (
    <div className="flex min-h-screen bg-[#F3F6FF]">
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-gray-100">
          <Link href="/" className="text-2xl font-black text-[#2457FF]">hafi<span className="text-[#FF6B00]">.</span> <span className="text-sm text-gray-500">Admin</span></Link>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {links.map((link) => (
            <Link key={link.name} href={link.href} className={\`block rounded-lg px-4 py-3 font-semibold transition \${pathname === link.href ? 'bg-[#2457FF] text-white' : 'text-gray-600 hover:bg-gray-50'}\`}>{link.name}</Link>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-100">
          <button onClick={handleLogout} className="w-full rounded-lg px-4 py-3 text-left font-semibold text-red-600 hover:bg-red-50">Lock & Logout</button>
        </div>
      </aside>
      <main className="flex-1"><div className="p-6 md:p-10">{children}</div></main>
    </div>
  );
}`,

  'app/admin/page.tsx': `'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export default function AdminOverview() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ providers: 0, pendingProviders: 0, listings: 0, pendingListings: 0 });
  const [pendingProvidersList, setPendingProvidersList] = useState<any[]>([]);
  const [pendingListingsList, setPendingListingsList] = useState<any[]>([]);
  const [saving, setSaving] = useState<string | null>(null);

  async function loadData() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.replace('/login'); return; }
    const { data: providers } = await supabase.from('providers').select('*').order('created_at', { ascending: false });
    const { data: listings } = await supabase.from('listings').select('*, listing_images(url, is_cover)').order('created_at', { ascending: false });

    setStats({
      providers: providers?.length || 0,
      pendingProviders: providers?.filter(p => p.verification_status === 'pending' || p.verification_status === 'under_review').length || 0,
      listings: listings?.length || 0,
      pendingListings: listings?.filter(l => l.status === 'pending' || l.status === 'under_review').length || 0,
    });
    setPendingProvidersList(providers?.filter(p => p.verification_status === 'pending' || p.verification_status === 'under_review') || []);
    setPendingListingsList(listings?.filter(l => l.status === 'pending' || l.status === 'under_review') || []);
    setLoading(false);
  }

  useEffect(() => { loadData(); }, []);

  async function updateProviderStatus(id: string, status: string) {
    setSaving(id);
    await supabase.from('providers').update({ verification_status: status, updated_at: new Date().toISOString() }).eq('id', id);
    await loadData();
    setSaving(null);
  }

  async function updateListingStatus(id: string, status: string) {
    setSaving(id);
    await supabase.from('listings').update({ status, updated_at: new Date().toISOString() }).eq('id', id);
    await loadData();
    setSaving(null);
  }

  if (loading) return <p className="font-semibold text-[#101B3F]">Loading Dashboard...</p>;

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-black text-[#101B3F]">Dashboard Overview</h1>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Providers" value={stats.providers} />
        <StatCard title="Pending Providers" value={stats.pendingProviders} highlight={stats.pendingProviders > 0} />
        <StatCard title="Total Listings" value={stats.listings} />
        <StatCard title="Pending Listings" value={stats.pendingListings} highlight={stats.pendingListings > 0} />
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-[#101B3F]">New Provider Requests</h2>
            <Link href="/admin/providers" className="text-sm font-semibold text-[#2457FF] hover:underline">View All</Link>
          </div>
          {pendingProvidersList.length === 0 ? (
            <div className="flex-1 flex items-center justify-center p-6 bg-gray-50 rounded-xl border border-dashed border-gray-200"><p className="text-gray-500 text-sm">No pending provider requests.</p></div>
          ) : (
            <div className="space-y-4">
              {pendingProvidersList.map((p) => (
                <div key={p.id} className="rounded-xl border border-gray-200 p-4">
                  <h3 className="font-bold text-[#101B3F]">{p.display_name}</h3>
                  <p className="text-sm text-gray-500">{p.provider_type.replace('_', ' ')} · {p.phone}</p>
                  <div className="mt-3 flex gap-2">
                    <button onClick={() => updateProviderStatus(p.id, 'approved')} disabled={saving === p.id} className="rounded-lg bg-green-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-green-700 disabled:opacity-50">Approve</button>
                    <button onClick={() => updateProviderStatus(p.id, 'rejected')} disabled={saving === p.id} className="rounded-lg bg-red-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-red-700 disabled:opacity-50">Reject</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-[#101B3F]">New Listing Requests</h2>
            <Link href="/admin/listings" className="text-sm font-semibold text-[#2457FF] hover:underline">View All</Link>
          </div>
          {pendingListingsList.length === 0 ? (
            <div className="flex-1 flex items-center justify-center p-6 bg-gray-50 rounded-xl border border-dashed border-gray-200"><p className="text-gray-500 text-sm">No pending listing requests.</p></div>
          ) : (
            <div className="space-y-4">
              {pendingListingsList.map((l) => {
                const cover = l.listing_images?.find((i: any) => i.is_cover) ?? l.listing_images?.[0];
                return (
                  <div key={l.id} className="rounded-xl border border-gray-200 p-4 flex gap-4">
                    <div className="h-16 w-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      {cover ? <img src={cover.url} alt="" className="h-full w-full object-cover" /> : null}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-[#101B3F] line-clamp-1">{l.title}</h3>
                      <p className="text-sm text-gray-500">{l.location} · {Number(l.price).toLocaleString()} {l.currency}</p>
                      <div className="mt-2 flex gap-2">
                        <button onClick={() => updateListingStatus(l.id, 'approved')} disabled={saving === l.id} className="rounded-lg bg-green-600 px-3 py-1 text-xs font-bold text-white hover:bg-green-700 disabled:opacity-50">Approve</button>
                        <button onClick={() => updateListingStatus(l.id, 'rejected')} disabled={saving === l.id} className="rounded-lg bg-red-600 px-3 py-1 text-xs font-bold text-white hover:bg-red-700 disabled:opacity-50">Reject</button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
function StatCard({ title, value, highlight = false }: { title: string; value: number; highlight?: boolean }) {
  return (
    <div className={\`rounded-2xl p-6 shadow-sm border \${highlight ? 'bg-[#FFF3E8] border-orange-200' : 'bg-white border-gray-100'}\`}>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className={\`mt-3 text-4xl font-black \${highlight ? 'text-[#FF6B00]' : 'text-[#2457FF]'}\`}>{value}</p>
    </div>
  );
}`,

  'app/admin/users/page.tsx': `'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function AdminUsers() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.replace('/login'); return; }
      const { data: profiles } = await supabase.from('profiles').select('*').order('created_at', { ascending: false }).limit(50);
      const { data: providers } = await supabase.from('providers').select('profile_id, provider_type');
      const merged = profiles?.map(p => {
        const isProvider = providers?.find(pr => pr.profile_id === p.id);
        return { ...p, role: isProvider ? 'Provider (' + isProvider.provider_type.replace('_', ' ') + ')' : 'Regular User' };
      });
      setUsers(merged || []);
      setLoading(false);
    })();
  }, [router]);

  if (loading) return <p className="font-semibold text-[#101B3F]">Loading Users...</p>;

  return (
    <div>
      <h1 className="text-3xl font-black text-[#101B3F]">All Users Database</h1>
      <p className="mt-2 text-gray-600">View and manage every registered user on HAFI.</p>
      <div className="mt-8 overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4">Full Name</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Phone</th>
              <th className="px-6 py-4">Joined Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold text-[#101B3F]">{u.full_name || 'No Name'}</td>
                <td className="px-6 py-4">
                  <span className={\`px-2.5 py-1 rounded-full text-xs font-bold \${u.role.includes('Provider') ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}\`}>{u.role}</span>
                </td>
                <td className="px-6 py-4">{u.phone || 'N/A'}</td>
                <td className="px-6 py-4">{new Date(u.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}`,

  'app/admin/messages/page.tsx': `'use client';
export default function AdminMessages() {
  return (
    <div className="h-[calc(100vh-100px)] flex flex-col">
      <h1 className="text-3xl font-black text-[#101B3F]">Live Chat Monitor</h1>
      <p className="mt-2 text-gray-600 mb-6">Supervise all conversations between buyers and providers.</p>
      <div className="flex-1 flex rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        <div className="w-1/3 border-r border-gray-200 bg-gray-50 overflow-y-auto">
          <div className="p-4 border-b border-gray-200 font-bold text-[#101B3F]">Active Conversations</div>
          <div className="p-4 border-b border-gray-100 bg-white cursor-pointer hover:bg-gray-50">
            <p className="font-bold text-sm text-[#101B3F]">Aline U. & Ineza Apartments</p>
            <p className="text-xs text-gray-500 mt-1 truncate">"Hello, is the apartment still available?"</p>
          </div>
        </div>
        <div className="flex-1 flex flex-col bg-[#F8FAFC]">
          <div className="p-4 border-b border-gray-200 bg-white flex justify-between items-center">
            <p className="font-bold text-[#101B3F]">Aline U. & Ineza Apartments</p>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-bold">Admin is Watching</span>
          </div>
          <div className="flex-1 p-6 space-y-4 overflow-y-auto">
            <div className="flex justify-start"><div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-tl-none max-w-md text-sm text-gray-700">Hello, is the apartment still available?</div></div>
            <div className="flex justify-end"><div className="bg-[#2457FF] text-white p-3 rounded-2xl rounded-tr-none max-w-md text-sm">Yes, it is! When would you like to visit?</div></div>
          </div>
          <div className="p-4 bg-white border-t border-gray-200 text-center text-sm text-gray-400 italic">Admin mode: Read-only</div>
        </div>
      </div>
    </div>
  );
}`,

  'app/provider/listings/new/page.tsx': `'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Uploader } from '@/components/uploader';

export default function NewListingPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [providerType, setProviderType] = useState<string | null>(null);
  const [providerId, setProviderId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdId, setCreatedId] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.replace('/login'); return; }
      const { data: p } = await supabase.from('providers').select('id, provider_type, verification_status').eq('profile_id', user.id).maybeSingle();
      if (!p) { router.replace('/provider/register'); return; }
      if (p.verification_status !== 'approved') { router.replace('/provider/status'); return; }
      setProviderId(p.id);
      setProviderType(p.provider_type);
      setChecking(false);
    })();
  }, [router]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>, actionStatus: 'draft' | 'pending') {
    e.preventDefault();
    if (!providerId || !providerType) return;
    setError(null); setSubmitting(true);
    const fd = new FormData(e.currentTarget);
    const listingType = providerType === 'property_owner' ? 'housing' : 'restaurant';
    
    const base: Record<string, unknown> = {
      provider_id: providerId, listing_type: listingType, status: actionStatus,
      title: String(fd.get('title') || '').trim(), description: String(fd.get('description') || '').trim(),
      location: String(fd.get('location') || '').trim(), address: String(fd.get('address') || '').trim(),
      contact_phone: String(fd.get('contact_phone') || '').trim(), currency: 'RWF', price: 0,
    };
    const wa = String(fd.get('contact_whatsapp') || '').trim();
    if (wa) base.contact_whatsapp = wa;

    if (listingType === 'housing') {
      base.category = String(fd.get('category') || 'room');
      base.price = Number(fd.get('price') || 0);
      base.rent_period = String(fd.get('rent_period') || 'month');
      const bd = fd.get('bedrooms'); if (bd) base.bedrooms = Number(bd);
      const ba = fd.get('bathrooms'); if (ba) base.bathrooms = Number(ba);
    } else {
      base.cuisine_type = String(fd.get('cuisine_type') || '').trim();
      base.opening_hours = String(fd.get('opening_hours') || '').trim();
    }

    const { data, error } = await supabase.from('listings').insert(base).select('id').single();
    setSubmitting(false);
    if (error) { setError(error.message); return; }
    setCreatedId(data.id);
  }

  if (checking || !providerType || !providerId) return <div className="p-10 text-center font-bold">Loading...</div>;

  if (createdId) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-10">
        <div className="rounded-xl bg-green-50 p-4 text-green-800 border border-green-200">✅ Listing Saved!</div>
        <div className="mt-6"><Uploader listingId={createdId} /></div>
        <button onClick={() => router.push('/provider/listings')} className="mt-6 w-full rounded-lg bg-[#2457FF] py-3 font-semibold text-white">Done → My Listings</button>
      </main>
    );
  }

  const isHousing = providerType === 'property_owner';

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold text-[#101B3F]">Add new listing</h1>
      <form className="mt-6 space-y-4">
        <label className="block"><span className="mb-1 block text-sm font-medium text-gray-700">Title</span><input name="title" required className="w-full rounded-lg border border-gray-300 px-3 py-2" /></label>
        <label className="block"><span className="mb-1 block text-sm font-medium text-gray-700">Description</span><textarea name="description" required rows={4} className="w-full rounded-lg border border-gray-300 px-3 py-2" /></label>
        {isHousing ? (
          <>
            <label className="block"><span className="mb-1 block text-sm font-medium text-gray-700">Price (RWF)</span><input name="price" type="number" required className="w-full rounded-lg border border-gray-300 px-3 py-2" /></label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block"><span className="mb-1 block text-sm font-medium text-gray-700">Bedrooms</span><input name="bedrooms" type="number" className="w-full rounded-lg border border-gray-300 px-3 py-2" /></label>
              <label className="block"><span className="mb-1 block text-sm font-medium text-gray-700">Bathrooms</span><input name="bathrooms" type="number" className="w-full rounded-lg border border-gray-300 px-3 py-2" /></label>
            </div>
          </>
        ) : (
          <label className="block"><span className="mb-1 block text-sm font-medium text-gray-700">Cuisine Type</span><input name="cuisine_type" required className="w-full rounded-lg border border-gray-300 px-3 py-2" /></label>
        )}
        <label className="block"><span className="mb-1 block text-sm font-medium text-gray-700">Location</span><input name="location" required className="w-full rounded-lg border border-gray-300 px-3 py-2" /></label>
        <label className="block"><span className="mb-1 block text-sm font-medium text-gray-700">Phone</span><input name="contact_phone" required className="w-full rounded-lg border border-gray-300 px-3 py-2" /></label>
        
        {error && <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}

        <div className="flex gap-3 mt-8">
          <button onClick={(e) => handleSubmit(e, 'draft')} disabled={submitting} className="w-1/2 rounded-lg border-2 border-[#2457FF] text-[#2457FF] py-3 font-semibold hover:bg-blue-50 disabled:opacity-50">Save as Draft</button>
          <button onClick={(e) => handleSubmit(e, 'pending')} disabled={submitting} className="w-1/2 rounded-lg bg-[#FF6B00] py-3 font-semibold text-white hover:bg-orange-600 disabled:opacity-50">Submit for Review</button>
        </div>
      </form>
    </main>
  );
}`
};

// 1. Kora Folders zose zikenewe
const folders = [
  'app/admin/users',
  'app/admin/messages',
  'app/admin/providers',
  'app/admin/listings',
  'app/provider/listings/new'
];
folders.forEach(folder => {
  if (!fs.existsSync(folder)) fs.mkdirSync(folder, { recursive: true });
});

// 2. Andika amafishi yose
Object.keys(files).forEach(path => {
  fs.writeFileSync(path, files[path]);
  console.log(`✅ Created: ${path}`);
});

// 3. Kora Git Commands
try {
  console.log("⏳ Running Git commands...");
  execSync('git add .', { stdio: 'inherit' });
  execSync('git commit -m "Automated Setup: Admin Security, Users, Chats, Drafts"', { stdio: 'inherit' });
  execSync('git push', { stdio: 'inherit' });
  console.log("🚀 SUCCESS! Code is pushed to GitHub. Vercel will build shortly.");
} catch (error) {
  console.log("⚠️ Git push failed. Check if you have internet or if there are no changes.");
}
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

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

  'app/auth/callback/route.ts': `import { NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/portal'

  if (code) {
    const cookieStore = await cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
      {
        cookies: {
          getAll() { return cookieStore.getAll() },
          setAll(cookiesToSet) {
            try {
              cookiesToSet.forEach(({ name, value, options }) =>
                cookieStore.set(name, value, options)
              )
            } catch {}
          },
        },
      }
    )
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) return NextResponse.redirect(\`\${origin}\${next}\`)
  }
  return NextResponse.redirect(\`\${origin}/login?error=auth-callback-failed\`)
}`,

  'app/portal/page.tsx': `'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function PortalRouter() {
  const router = useRouter();
  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.replace('/login'); return; }
      const { data: admin } = await supabase.from('admins').select('role').eq('user_id', user.id).maybeSingle();
      if (admin) { router.replace('/admin'); return; }
      const { data: provider } = await supabase.from('providers').select('id').eq('profile_id', user.id).maybeSingle();
      if (provider) { router.replace('/provider/dashboard'); return; }
      router.replace('/buyer');
    })();
  }, [router]);
  return <div className="flex min-h-screen items-center justify-center bg-[#F3F6FF]"><p className="font-bold">Loading your portal...</p></div>;
}`,

  'app/login/page.tsx': `'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [step, setStep] = useState<'email' | 'password'>('email');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [magicLinkSent, setMagicLinkSent] = useState(false);

  async function handleGoogleLogin() {
    setLoading(true); setError(null);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: \`\${window.location.origin}/auth/callback\` },
    });
    if (error) { setError(error.message); setLoading(false); }
  }

  async function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setError(null);
    const { error } = await supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: false } });
    if (error) { setError(error.message); setLoading(false); } 
    else { setMagicLinkSent(true); setStep('password'); setLoading(false); }
  }

  async function handlePasswordLogin(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) { setError(error.message); setLoading(false); return; }
    router.push('/portal'); router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F3F6FF] p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="text-center mb-8">
          <Link href="/" className="text-3xl font-black text-[#2457FF]">hafi<span className="text-[#FF6B00]">.</span></Link>
          <h1 className="mt-4 text-2xl font-bold text-[#101B3F]">Welcome back</h1>
        </div>
        {!magicLinkSent && (
          <>
            <button onClick={handleGoogleLogin} disabled={loading} className="w-full flex items-center justify-center gap-3 rounded-lg border border-gray-300 bg-white px-4 py-3 font-medium text-gray-700 hover:bg-gray-50 transition">
              <svg className="h-5 w-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              Continue with Google
            </button>
            <div className="my-6 flex items-center"><div className="flex-1 border-t border-gray-300"></div><span className="px-4 text-sm text-gray-500">or</span><div className="flex-1 border-t border-gray-300"></div></div>
          </>
        )}
        {step === 'email' && !magicLinkSent && (
          <form onSubmit={handleEmailSubmit} className="space-y-4">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full rounded-lg border px-4 py-2" placeholder="you@example.com" />
            {error && <div className="text-red-600 text-sm">{error}</div>}
            <button type="submit" disabled={loading} className="w-full rounded-lg bg-[#2457FF] py-3 font-bold text-white">Continue with Email</button>
          </form>
        )}
        {magicLinkSent && (
          <div className="bg-green-50 p-6 border border-green-200 text-center">
            <h3 className="text-lg font-bold text-green-800">Check your email!</h3>
            <button onClick={() => { setMagicLinkSent(false); setStep('password'); }} className="mt-4 text-sm font-bold text-[#2457FF]">I have verified my email</button>
          </div>
        )}
        {step === 'password' && !magicLinkSent && (
          <form onSubmit={handlePasswordLogin} className="space-y-4">
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full rounded-lg border px-4 py-2" placeholder="••••••••" />
            {error && <div className="text-red-600 text-sm">{error}</div>}
            <button type="submit" disabled={loading} className="w-full rounded-lg bg-[#2457FF] py-3 font-bold text-white">Log In</button>
          </form>
        )}
      </div>
    </main>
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
  const ADMIN_EMAIL = 'irasoftfabien@gmail.com';

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user || user.email !== ADMIN_EMAIL) { router.replace('/'); return; }
      setIsAdmin(true);
      if (sessionStorage.getItem('admin_unlocked') === 'true') setIsUnlocked(true);
    })();
  }, [router]);

  function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    if (pin === SECRET_PIN) { sessionStorage.setItem('admin_unlocked', 'true'); setIsUnlocked(true); setError(''); }
    else { setError('PIN itari yo.'); setPin(''); }
  }

  if (isAdmin === null) return <div className="p-10 text-center font-bold">Checking Admin Access...</div>;
  if (!isUnlocked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#101B3F]">
        <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl">
          <h1 className="text-2xl font-black text-center">Admin Security</h1>
          <form onSubmit={handleUnlock} className="space-y-4 mt-6">
            <input type="password" maxLength={4} value={pin} onChange={(e) => setPin(e.target.value)} placeholder="••••" className="w-full text-center text-3xl tracking-widest rounded-xl border-2 py-3" autoFocus />
            {error && <p className="text-sm text-red-600 text-center">{error}</p>}
            <button type="submit" className="w-full rounded-xl bg-[#2457FF] py-3 font-bold text-white">Unlock</button>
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
    { name: 'Feedback Inbox', href: '/admin/feedback' },
  ];

  return (
    <div className="flex min-h-screen bg-[#F3F6FF]">
      <aside className="w-64 bg-white border-r flex flex-col hidden md:flex">
        <div className="p-6 border-b"><Link href="/" className="text-2xl font-black text-[#2457FF]">hafi<span className="text-[#FF6B00]">.</span></Link></div>
        <nav className="flex-1 p-4 space-y-2">
          {links.map((link) => (
            <Link key={link.name} href={link.href} className={\`block rounded-lg px-4 py-3 font-semibold \${pathname === link.href ? 'bg-[#2457FF] text-white' : 'text-gray-600 hover:bg-gray-50'}\`}>{link.name}</Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-10">{children}</main>
    </div>
  );
}`,

  'app/admin/feedback/page.tsx': `'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminFeedback() {
  const [feedbacks, setFeedbacks] = useState<any[]>([]);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  async function load() {
    const { data } = await supabase.from('feedbacks').select('*, profiles(full_name, phone)').order('created_at', { ascending: false });
    if (data) setFeedbacks(data);
  }
  useEffect(() => { load(); }, []);

  async function handleReply(id: string) {
    if (!replyText.trim()) return;
    await supabase.from('feedbacks').update({ admin_reply: replyText, status: 'reviewed' }).eq('id', id);
    setReplyingTo(null); setReplyText(''); load();
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-black mb-8">Feedback Inbox</h1>
      <div className="space-y-4">
        {feedbacks.map((fb) => (
          <div key={fb.id} className="bg-white p-6 rounded-xl border">
            <p className="font-bold mb-2">{fb.profiles?.full_name || 'User'} ({fb.type})</p>
            <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">{fb.content}</p>
            {fb.admin_reply && <div className="mt-4 bg-blue-50 p-4 text-blue-800"><strong>Your Reply:</strong> {fb.admin_reply}</div>}
            {replyingTo === fb.id ? (
              <div className="mt-4">
                <textarea value={replyText} onChange={(e) => setReplyText(e.target.value)} className="w-full border p-2 rounded" rows={3} />
                <button onClick={() => handleReply(fb.id)} className="mt-2 bg-blue-600 text-white px-4 py-2 rounded">Send</button>
              </div>
            ) : (
              <button onClick={() => setReplyingTo(fb.id)} className="mt-4 text-blue-600 font-bold hover:underline">Reply</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}`,

  'app/feedback/page.tsx': `'use client';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function FeedbackPage() {
  const [type, setType] = useState('comment');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { error } = await supabase.from('feedbacks').insert({ user_id: user.id, type, content });
    if (error) setMsg(error.message); else { setMsg('Sent successfully!'); setContent(''); }
    setLoading(false);
  }

  return (
    <div className="max-w-xl mx-auto p-10">
      <h1 className="text-2xl font-bold mb-6">Give Feedback</h1>
      {msg && <div className="mb-4 text-green-600">{msg}</div>}
      <form onSubmit={submit} className="space-y-4">
        <select value={type} onChange={(e) => setType(e.target.value)} className="w-full border p-3 rounded">
          <option value="comment">Comment</option>
          <option value="idea">Idea</option>
          <option value="appreciation">Appreciation</option>
        </select>
        <textarea value={content} onChange={(e) => setContent(e.target.value)} className="w-full border p-3 rounded" rows={5} required />
        <button type="submit" disabled={loading} className="bg-[#2457FF] text-white px-6 py-3 rounded-lg w-full">Send to Admin</button>
      </form>
    </div>
  );
}`,

  'app/buyer/page.tsx': `'use client';
import Link from 'next/link';
export default function BuyerDashboard() {
  return (
    <main className="min-h-screen bg-[#F3F6FF] p-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-black mb-8">Buyer Dashboard</h1>
        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/messages" className="bg-white p-6 rounded-xl shadow-sm hover:border-blue-500 border">My Messages</Link>
          <Link href="/feedback" className="bg-white p-6 rounded-xl shadow-sm hover:border-orange-500 border">Give Feedback</Link>
          <Link href="/" className="bg-white p-6 rounded-xl shadow-sm hover:border-blue-500 border">Back to Home</Link>
        </div>
      </div>
    </main>
  );
}`,

  'app/provider/dashboard/page.tsx': `'use client';
import Link from 'next/link';
export default function ProviderDashboard() {
  return (
    <main className="min-h-screen bg-[#F3F6FF] p-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-black mb-8">Provider Dashboard</h1>
        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/provider/listings" className="bg-white p-6 rounded-xl shadow-sm hover:border-blue-500 border">My Listings</Link>
          <Link href="/provider/listings/new" className="bg-white p-6 rounded-xl shadow-sm hover:border-orange-500 border">Add New Listing</Link>
          <Link href="/" className="bg-white p-6 rounded-xl shadow-sm hover:border-blue-500 border">Back to Home</Link>
        </div>
      </div>
    </main>
  );
}`
};

console.log("⏳ Irimo gushyiraho amafishi n'ama-folders...");

Object.keys(files).forEach((filePath) => {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, files[filePath]);
  console.log(`✅ Byakozwe: ${filePath}`);
});

console.log("\n⏳ Irimo kohereza kuri GitHub...");
try {
  execSync('git add .', { stdio: 'inherit' });
  execSync('git commit -m "Master Fix: Re-wrote all important files, fixed layouts, added dashboards and feedback"', { stdio: 'inherit' });
  execSync('git push', { stdio: 'inherit' });
  console.log("\n🚀 BYOSE BYAGENZE NEZA! Vercel izahita yubaka.");
} catch (error) {
  console.log("\n⚠️ Git push ntiyakunze. Reba niba internet ikora cyangwa niba hari amafishi udahinduye.");
}
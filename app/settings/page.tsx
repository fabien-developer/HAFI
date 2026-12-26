'use client';
import { BackButton } from '@/components/back-button';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { PageBanner } from '@/components/page-banner';

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.replace('/login'); return; }
      setUser(user);
      const { data: profile } = await supabase.from('profiles').select('full_name, phone').eq('id', user.id).maybeSingle();
      if (profile) { setFullName(profile.full_name || ''); setPhone(profile.phone || ''); }
      setLoading(false);
    })();
  }, [router]);

  async function updateProfile(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true); setMessage({ type: '', text: '' });
    const { error } = await supabase.from('profiles').update({ full_name: fullName, phone }).eq('id', user.id);
    if (error) setMessage({ type: 'error', text: error.message });
    else setMessage({ type: 'success', text: 'Umwirondoro wahinduwe neza!' });
    setSaving(false);
  }

  async function updatePassword(e: React.FormEvent) {
    e.preventDefault();
    if (newPassword.length < 6) { setMessage({ type: 'error', text: 'Ijambo ry\'ibanga rigomba kuba nibura 6.' }); return; }
    setSaving(true); setMessage({ type: '', text: '' });
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) setMessage({ type: 'error', text: error.message });
    else { setMessage({ type: 'success', text: 'Ijambo ry\'ibanga ryahinduwe!' }); setNewPassword(''); }
    setSaving(false);
  }

  async function handleLogout() { await supabase.auth.signOut(); router.push('/'); }

  if (loading) return <div className="flex min-h-screen items-center justify-center bg-[#F3F6FF]"><p className="font-bold">Loading...</p></div>;

  return (
    <main className="min-h-screen bg-[#F3F6FF] pb-24">
      <PageBanner
        title="Settings"
        subtitle="Manage your profile, password, and account."
        imageUrl="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80"
      />
      <div className="mx-auto max-w-2xl px-4 py-8">
        <Link href="/me" className="text-sm font-semibold text-[#2457FF]">? <BackButton /></Link>
        {message.text && <div className={`mt-4 rounded-xl p-4 text-sm font-medium ${message.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>{message.text}</div>}
        <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm border">
          <h2 className="text-xl font-bold mb-4">Profile</h2>
          <form onSubmit={updateProfile} className="space-y-4">
            <div><label className="block text-sm font-medium mb-1">Email</label><input type="email" value={user?.email || ''} disabled className="w-full rounded-lg border bg-gray-50 px-4 py-2 text-gray-500" /></div>
            <div><label className="block text-sm font-medium mb-1">Full Name</label><input value={fullName} onChange={(e) => setFullName(e.target.value)} required className="w-full rounded-lg border px-4 py-2" /></div>
            <div><label className="block text-sm font-medium mb-1">Phone</label><input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-lg border px-4 py-2" /></div>
            <button type="submit" disabled={saving} className="rounded-lg bg-[#101B3F] px-6 py-3 font-bold text-white disabled:opacity-50">{saving ? 'Saving...' : 'Save Changes'}</button>
          </form>
        </div>
        <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm border">
          <h2 className="text-xl font-bold mb-4">Password</h2>
          <form onSubmit={updatePassword} className="space-y-4">
            <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="New password (min 6)" className="w-full rounded-lg border px-4 py-2" />
            <button type="submit" disabled={saving || !newPassword} className="rounded-lg bg-[#FF6B00] px-6 py-3 font-bold text-white disabled:opacity-50">{saving ? 'Updating...' : 'Update Password'}</button>
          </form>
        </div>
        <button onClick={handleLogout} className="mt-6 w-full rounded-2xl border-2 border-red-600 py-3 font-bold text-red-600 hover:bg-red-50">Log Out</button>
      </div>
    </main>
  );
}


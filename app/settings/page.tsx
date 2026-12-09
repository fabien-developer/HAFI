'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export default function SettingsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  
  // States zo kubika amakuru
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [newPassword, setNewPassword] = useState('');
  
  // States zo kwerekana ubutumwa
  const [message, setMessage] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.replace('/login');
        return;
      }
      setUser(user);

      // Dushake amakuru ye muri 'profiles'
      const { data: profile } = await supabase
        .from('profiles')
        .select('full_name, phone')
        .eq('id', user.id)
        .maybeSingle();

      if (profile) {
        setFullName(profile.full_name || '');
        setPhone(profile.phone || '');
      }
      setLoading(false);
    })();
  }, [router]);

  async function updateProfile(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });

    const { error } = await supabase
      .from('profiles')
      .update({ full_name: fullName, phone: phone })
      .eq('id', user.id);

    if (error) {
      setMessage({ type: 'error', text: error.message });
    } else {
      setMessage({ type: 'success', text: 'Umwirondoro wawe wahinduwe neza!' });
    }
    setSaving(false);
  }

  async function updatePassword(e: React.FormEvent) {
    e.preventDefault();
    if (newPassword.length < 6) {
      setMessage({ type: 'error', text: 'Ijambo ry\'ibanga rigomba kuba nibura inyuguti 6.' });
      return;
    }
    setSaving(true);
    setMessage({ type: '', text: '' });

    const { error } = await supabase.auth.updateUser({ password: newPassword });

    if (error) {
      setMessage({ type: 'error', text: error.message });
    } else {
      setMessage({ type: 'success', text: 'Ijambo ry\'ibanga ryahinduwe neza!' });
      setNewPassword('');
    }
    setSaving(false);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push('/');
  }

  if (loading) {
    return <main className="flex min-h-screen items-center justify-center bg-[#F3F6FF]"><p className="font-semibold text-[#101B3F]">Loading Settings...</p></main>;
  }

  return (
    <main className="min-h-screen bg-[#F3F6FF] py-12 px-4">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Link href="/" className="text-sm font-semibold text-[#2457FF] hover:underline">← Back to HAFI</Link>
            <h1 className="mt-2 text-3xl font-black text-[#101B3F]">Account Settings</h1>
            <p className="mt-1 text-gray-600">Manage your profile, security, and account preferences.</p>
          </div>
        </div>

        {message.text && (
          <div className={`mb-6 rounded-xl p-4 text-sm font-medium ${message.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>
            {message.text}
          </div>
        )}

        <div className="grid gap-8 md:grid-cols-3">
          {/* Menyu y'ibumoso */}
          <aside className="space-y-2">
            <div className="rounded-xl bg-white p-2 shadow-sm border border-gray-100">
              <button className="w-full rounded-lg bg-[#2457FF] px-4 py-3 text-left font-bold text-white">Profile Details</button>
              <button className="w-full rounded-lg px-4 py-3 text-left font-semibold text-gray-600 hover:bg-gray-50 transition">Security & Password</button>
              <button onClick={handleLogout} className="w-full rounded-lg px-4 py-3 text-left font-bold text-red-600 hover:bg-red-50 transition mt-2">Log Out</button>
            </div>
          </aside>

          {/* Ibiyikorwa */}
          <div className="md:col-span-2 space-y-6">
            
            {/* Profile Form */}
            <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-[#101B3F] mb-4">Profile Information</h2>
              <form onSubmit={updateProfile} className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Email Address</label>
                  <input type="email" value={user?.email || ''} disabled className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-gray-500" />
                  <p className="mt-1 text-xs text-gray-400">Email cannot be changed.</p>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Full Name</label>
                  <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} required className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-[#2457FF] focus:outline-none" placeholder="Your full name" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Phone Number</label>
                  <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-[#2457FF] focus:outline-none" placeholder="+250..." />
                </div>
                <button type="submit" disabled={saving} className="rounded-lg bg-[#101B3F] px-6 py-3 font-bold text-white hover:bg-gray-800 disabled:opacity-50 transition">
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            </div>

            {/* Password Form */}
            <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-[#101B3F] mb-4">Security & Password</h2>
              <form onSubmit={updatePassword} className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">New Password</label>
                  <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-[#2457FF] focus:outline-none" placeholder="Enter a strong password (min 6 characters)" />
                </div>
                <button type="submit" disabled={saving || !newPassword} className="rounded-lg bg-[#FF6B00] px-6 py-3 font-bold text-white hover:bg-orange-600 disabled:opacity-50 transition">
                  {saving ? 'Updating...' : 'Update Password'}
                </button>
              </form>
            </div>

            {/* Danger Zone */}
            <div className="rounded-2xl bg-white p-6 shadow-sm border border-red-100">
              <h2 className="text-xl font-bold text-red-600 mb-2">Account Actions</h2>
              <p className="text-sm text-gray-500 mb-4">If you log out, you will need to sign in again to access your account.</p>
              <button onClick={handleLogout} className="rounded-lg border-2 border-red-600 px-6 py-3 font-bold text-red-600 hover:bg-red-50 transition">
                Log Out of HAFI
              </button>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
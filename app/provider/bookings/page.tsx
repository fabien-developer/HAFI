'use client';
import { BackButton } from '@/components/back-button';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { PageBanner } from '@/components/page-banner';

export default function ProviderBookings() {
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState<any[]>([]);
  const [message, setMessage] = useState('');

  async function load() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setLoading(false); return; }
    const { data: provider } = await supabase.from('providers').select('id').eq('profile_id', user.id).maybeSingle();
    if (!provider) { setLoading(false); return; }
    const { data } = await supabase.from('bookings').select('*, listings(title)').eq('provider_id', provider.id).order('created_at', { ascending: false });
    setBookings(data || []); setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function updateStatus(id: string, status: string) {
    const { error } = await supabase.from('bookings').update({ status }).eq('id', id);
    if (error) setMessage(error.message); else { setMessage(`Booking marked as ${status}.`); load(); }
  }

  if (loading) return <div className="p-10 text-center font-bold">Loading Bookings...</div>;

  return (
    <main className="min-h-screen bg-[#F3F6FF] pb-24">
      <PageBanner
        title="Booking Requests"
        subtitle="Accept or reject booking requests from buyers."
        imageUrl="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=80"
      />
      <div className="mx-auto max-w-4xl px-4 py-8">
        <Link href="/provider/dashboard" className="text-sm font-semibold text-[#2457FF]">â† <BackButton /></Link>
        {message && <div className="mt-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm font-semibold text-green-700">{message}</div>}
        {bookings.length === 0 ? (
          <p className="mt-8 rounded-xl border-2 border-dashed p-10 text-center text-gray-500">Nta booking request ufite ubu.</p>
        ) : (
          <div className="mt-6 space-y-4">
            {bookings.map((b) => (
              <div key={b.id} className="rounded-2xl border bg-white p-5">
                <div className="flex flex-wrap justify-between gap-2">
                  <div>
                    <p className="font-bold text-[#101B3F]">{b.full_name}</p>
                    <p className="text-sm text-gray-500">ðŸ“ž {b.phone}</p>
                    <p className="mt-1 text-sm text-gray-600">Listing: <strong>{b.listings?.title || 'â€”'}</strong></p>
                    <p className="text-sm text-gray-600">Date: {b.preferred_date || 'Not specified'} Â· Guests: {b.guests}</p>
                    {b.message && <p className="mt-2 rounded-lg bg-gray-50 p-3 text-sm">{b.message}</p>}
                  </div>
                  <span className="h-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-[#2457FF]">{b.status}</span>
                </div>
                {b.status === 'pending' && (
                  <div className="mt-4 flex gap-2">
                    <button onClick={() => updateStatus(b.id, 'accepted')} className="rounded-lg bg-green-600 px-4 py-2 text-xs font-bold text-white">Accept</button>
                    <button onClick={() => updateStatus(b.id, 'rejected')} className="rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white">Reject</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

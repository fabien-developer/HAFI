'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminBookings() {
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('bookings')
        .select('*, listings(title)')
        .order('created_at', { ascending: false });
      setBookings(data || []);
      setLoading(false);
    })();
  }, []);

  if (loading) return <p className="font-semibold text-[#101B3F]">Loading Bookings...</p>;

  return (
    <div>
      <h1 className="text-3xl font-black text-[#101B3F]">All Bookings</h1>
      <p className="mt-2 text-gray-600 mb-8">Monitor booking requests between buyers and providers.</p>

      {bookings.length === 0 ? (
        <div className="rounded-2xl border bg-white p-12 text-center text-gray-500">
          Nta bookings zirahari.
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((b) => (
            <div key={b.id} className="rounded-xl border bg-white p-5">
              <div className="flex justify-between">
                <div>
                  <p className="font-bold text-[#101B3F]">{b.full_name} · {b.phone}</p>
                  <p className="text-sm text-gray-500">
                    Listing: {b.listings?.title || '—'} · Date: {b.preferred_date || '—'} · Guests: {b.guests}
                  </p>
                </div>
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-bold">{b.status}</span>
              </div>
              {b.message && <p className="mt-2 text-sm text-gray-700">{b.message}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

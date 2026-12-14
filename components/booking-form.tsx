'use client';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export function BookingForm({
  listingId,
  providerId,
}: {
  listingId: string;
  providerId: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.push('/login');
      return;
    }
    const { error } = await supabase.from('bookings').insert({
      listing_id: listingId,
      buyer_id: user.id,
      provider_id: providerId,
      full_name: fullName.trim(),
      phone: phone.trim(),
      preferred_date: date || null,
      guests,
      message: message.trim(),
      status: 'pending',
    });
    setLoading(false);
    if (error) setError(error.message);
    else setDone(true);
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="mt-2 w-full rounded-lg bg-[#FF6B00] py-2.5 text-center font-semibold text-white hover:bg-orange-600 transition"
      >
        📅 Request Booking / Visit
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-black text-[#101B3F]">Request Booking</h3>
              <button onClick={() => { setOpen(false); setDone(false); setError(''); }} className="text-gray-400">✕</button>
            </div>

            {done ? (
              <div className="py-6 text-center">
                <div className="mb-3 text-4xl">✅</div>
                <p className="font-bold text-green-700">Booking request sent!</p>
                <p className="mt-1 text-sm text-gray-500">Provider azahita abireba mu cyumba cye.</p>
                <button
                  onClick={() => { setOpen(false); setDone(false); }}
                  className="mt-4 rounded-lg bg-[#2457FF] px-6 py-2 text-sm font-bold text-white"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-3">
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  placeholder="Full name"
                  className="w-full rounded-lg border p-3 text-sm"
                />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  placeholder="Phone number"
                  className="w-full rounded-lg border p-3 text-sm"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-lg border p-3 text-sm"
                  />
                  <input
                    type="number"
                    min={1}
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full rounded-lg border p-3 text-sm"
                    placeholder="Guests"
                  />
                </div>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  placeholder="Message (optional)"
                  className="w-full rounded-lg border p-3 text-sm"
                />
                {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
                <button
                  disabled={loading}
                  className="w-full rounded-lg bg-[#FF6B00] py-3 font-bold text-white disabled:opacity-50"
                >
                  {loading ? 'Sending...' : 'Send Booking Request'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export function ReportButton({
  listingId,
  providerProfileId,
}: {
  listingId: string;
  providerProfileId?: string | null;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('Fake Listing / Scam');
  const [details, setDetails] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  async function handleReport(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.push('/login');
      return;
    }

    const { error } = await supabase.from('reports').insert({
      reporter_id: user.id,
      reported_profile_id: providerProfileId || null,
      listing_id: listingId,
      reason,
      details: details.trim(),
    });

    setLoading(false);
    if (error) {
      setError(error.message);
    } else {
      setDone(true);
      setDetails('');
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="mt-3 w-full rounded-lg border border-red-200 bg-red-50 py-2 text-center text-xs font-bold text-red-600 hover:bg-red-100 transition"
      >
        🚩 Report Scam / Fraud
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-black text-[#101B3F]">Report Listing</h3>
              <button
                onClick={() => { setOpen(false); setDone(false); setError(''); }}
                className="text-gray-400 hover:text-gray-600 text-xl"
              >
                ✕
              </button>
            </div>

            {done ? (
              <div className="text-center py-6">
                <div className="text-4xl mb-3">✅</div>
                <p className="font-bold text-green-700">Report sent to HAFI Admin!</p>
                <p className="text-sm text-gray-500 mt-2">
                  Murakoze kubufasha kubungabunga umutekano wa HAFI. Admin azabigenzura ako kanya.
                </p>
                <button
                  onClick={() => { setOpen(false); setDone(false); }}
                  className="mt-5 rounded-lg bg-[#2457FF] px-6 py-2 text-sm font-bold text-white"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleReport} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Reason
                  </label>
                  <select
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-[#2457FF] focus:outline-none"
                  >
                    <option value="Fake Listing / Scam">Fake Listing / Scam</option>
                    <option value="Wrong Price / Fraud">Wrong Price / Fraud</option>
                    <option value="Already Rented / Unavailable">Already Rented / Unavailable</option>
                    <option value="Asking for Advance Money">Asking for Advance Money</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Details (Optional)
                  </label>
                  <textarea
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    rows={4}
                    placeholder="Sobanura ikibazo ugaragaje..."
                    className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-[#2457FF] focus:outline-none"
                  />
                </div>

                {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-red-600 py-3 font-bold text-white hover:bg-red-700 disabled:opacity-50"
                >
                  {loading ? 'Sending...' : 'Submit Report to Admin'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
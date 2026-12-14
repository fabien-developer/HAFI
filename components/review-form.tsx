'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export function ReviewForm({ listingId }: { listingId: string }) {
  const [user, setUser] = useState<any>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  async function load() {
    const { data } = await supabase
      .from('reviews')
      .select('*, profiles(full_name)')
      .eq('listing_id', listingId)
      .order('created_at', { ascending: false });
    if (data) setReviews(data);
  }

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    load();
  }, [listingId]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    const { error } = await supabase.from('reviews').insert({
      listing_id: listingId,
      user_id: user.id,
      rating,
      comment,
    });
    setLoading(false);
    if (error) setMsg(error.message);
    else { setMsg('Review submitted!'); setComment(''); setRating(5); load(); }
  }

  return (
    <div className="mt-8 rounded-2xl border bg-white p-6">
      <h2 className="text-xl font-bold text-[#101B3F] mb-4">Reviews & Ratings</h2>

      {reviews.length === 0 && <p className="text-sm text-gray-500 mb-4">Nta reviews zirahari.</p>}

      <div className="space-y-3 mb-6">
        {reviews.map((r) => (
          <div key={r.id} className="rounded-xl bg-gray-50 p-4 border">
            <p className="text-yellow-500">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</p>
            <p className="font-bold text-sm text-[#101B3F]">{r.profiles?.full_name || 'User'}</p>
            <p className="text-sm text-gray-700">{r.comment}</p>
          </div>
        ))}
      </div>

      {user ? (
        <form onSubmit={submit} className="space-y-3">
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setRating(n)}
                className={`text-2xl ${n <= rating ? 'text-yellow-500' : 'text-gray-300'}`}
              >
                ★
              </button>
            ))}
          </div>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            required
            placeholder="Andika igitekerezo cyawe..."
            className="w-full rounded-lg border p-3 text-sm"
          />
          <button disabled={loading} className="rounded-lg bg-[#2457FF] px-5 py-2 text-sm font-bold text-white">
            {loading ? 'Sending...' : 'Submit Review'}
          </button>
          {msg && <p className="text-xs text-green-600 font-semibold">{msg}</p>}
        </form>
      ) : (
        <p className="text-sm text-gray-500">Injira kugira ngo utange review.</p>
      )}
    </div>
  );
}

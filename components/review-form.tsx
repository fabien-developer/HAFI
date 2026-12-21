'use client';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';

export function ReviewForm({ listingId }: { listingId: string }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMsg('');
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setMsg('Injira kugira ngo utange review.');
      setLoading(false);
      return;
    }
    const { error } = await supabase.from('reviews').insert({
      listing_id: listingId,
      user_id: user.id,
      rating,
      comment: comment.trim(),
    });
    setLoading(false);
    if (error) setMsg(error.message);
    else {
      setMsg('Review submitted! Murakoze.');
      setComment('');
      setRating(5);
    }
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border bg-white p-6">
      <h3 className="text-lg font-bold text-[#101B3F] mb-3">Leave a Review</h3>
      <div className="flex gap-2 mb-3">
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
        className="w-full rounded-lg border border-gray-300 p-3 text-sm"
      />
      <button
        disabled={loading}
        className="mt-3 rounded-lg bg-[#2457FF] px-5 py-2 text-sm font-bold text-white disabled:opacity-50"
      >
        {loading ? 'Sending...' : 'Submit Review'}
      </button>
      {msg && <p className="mt-2 text-xs font-semibold text-green-600">{msg}</p>}
    </form>
  );
}

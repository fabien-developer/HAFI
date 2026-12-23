'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { checkRateLimit } from '@/lib/rate-limit';

export default function FeedbackPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [type, setType] = useState<'comment' | 'idea' | 'appreciation'>('comment');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.replace('/login');
      else setUser(data.user);
    });
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim() || !user) return;

    // Rate limit: max 5 feedbacks per 5 minutes
    if (!checkRateLimit('feedback_' + user.id, 5, 5 * 60 * 1000)) {
      setMessage({ type: 'error', text: 'Urimo kohereza cyane. Tegereza iminota 5.' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });
    const { error } = await supabase.from('feedbacks').insert({ user_id: user.id, type, content: content.trim() });
    if (error) setMessage({ type: 'error', text: error.message });
    else {
      setMessage({ type: 'success', text: 'Murakoze! Ubutumwa bwageze kuri Admin.' });
      setContent('');
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-[#F3F6FF] py-12 px-4 pb-24">
      <div className="mx-auto max-w-2xl">
        <Link href="/me" className="text-sm font-semibold text-[#2457FF]">? Back to Me</Link>
        <h1 className="mt-2 text-3xl font-black text-[#101B3F]">Share your feedback</h1>
        <p className="mt-1 text-gray-600">Tell us what you think. We read every message.</p>

        {message.text && (
          <div className={`mt-4 rounded-xl p-4 text-sm font-medium ${message.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
            {message.text}
          </div>
        )}

        <div className="mt-6 rounded-2xl bg-white p-8 shadow-sm border">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-3 gap-3">
              <button type="button" onClick={() => setType('comment')} className={`rounded-xl border-2 p-4 text-center ${type === 'comment' ? 'border-[#2457FF] bg-blue-50 text-[#2457FF]' : 'border-gray-200 text-gray-500'}`}>
                <span className="block text-2xl mb-1">??</span>
                <span className="text-sm font-semibold">Comment</span>
              </button>
              <button type="button" onClick={() => setType('idea')} className={`rounded-xl border-2 p-4 text-center ${type === 'idea' ? 'border-[#FF6B00] bg-orange-50 text-[#FF6B00]' : 'border-gray-200 text-gray-500'}`}>
                <span className="block text-2xl mb-1">??</span>
                <span className="text-sm font-semibold">Idea</span>
              </button>
              <button type="button" onClick={() => setType('appreciation')} className={`rounded-xl border-2 p-4 text-center ${type === 'appreciation' ? 'border-green-500 bg-green-50 text-green-700' : 'border-gray-200 text-gray-500'}`}>
                <span className="block text-2xl mb-1">??</span>
                <span className="text-sm font-semibold">Appreciate</span>
              </button>
            </div>

            <textarea value={content} onChange={(e) => setContent(e.target.value)} required rows={5} placeholder="Andika ubutumwa bwawe..." className="w-full rounded-xl border border-gray-300 p-4 text-sm" />
            <button type="submit" disabled={loading || !content.trim()} className="w-full rounded-xl bg-[#2457FF] py-4 font-bold text-white disabled:opacity-50">
              {loading ? 'Sending...' : 'Send to HAFI Team'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

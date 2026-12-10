'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export default function FeedbackPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [type, setType] = useState<'comment' | 'idea' | 'appreciation'>('comment');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        router.replace('/login');
      } else {
        setUser(data.user);
      }
    });
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim() || !user) return;

    setLoading(true);
    setMessage({ type: '', text: '' });

    const { error } = await supabase.from('feedbacks').insert({
      user_id: user.id,
      type: type,
      content: content.trim(),
    });

    if (error) {
      setMessage({ type: 'error', text: error.message });
    } else {
      setMessage({ type: 'success', text: 'Murakoze cyane! Ubutumwa bwawe bwageze kuri HAFI Admin.' });
      setContent(''); // Gusiba ibyanditse nyuma yo kohereza
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-[#F3F6FF] py-12 px-4">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8">
          <Link href="/portal" className="text-sm font-semibold text-[#2457FF] hover:underline">
            ← Back to Dashboard
          </Link>
          <h1 className="mt-2 text-3xl font-black text-[#101B3F]">Share your feedback</h1>
          <p className="mt-1 text-gray-600">Tell us what you think. We read every message to make HAFI better.</p>
        </div>

        {message.text && (
          <div className={`mb-6 rounded-xl p-4 text-sm font-medium ${message.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>
            {message.text}
          </div>
        )}

        <div className="rounded-2xl bg-white p-8 shadow-sm border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Guhitamo icyo ushaka kuvuga */}
            <div>
              <label className="mb-3 block text-sm font-bold text-[#101B3F]">What would you like to share?</label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setType('comment')}
                  className={`rounded-xl border-2 p-4 text-center transition ${type === 'comment' ? 'border-[#2457FF] bg-blue-50 text-[#2457FF]' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}
                >
                  <span className="block text-2xl mb-1">💬</span>
                  <span className="text-sm font-semibold">Comment</span>
                </button>
                <button
                  type="button"
                  onClick={() => setType('idea')}
                  className={`rounded-xl border-2 p-4 text-center transition ${type === 'idea' ? 'border-[#FF6B00] bg-orange-50 text-[#FF6B00]' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}
                >
                  <span className="block text-2xl mb-1">💡</span>
                  <span className="text-sm font-semibold">Idea</span>
                </button>
                <button
                  type="button"
                  onClick={() => setType('appreciation')}
                  className={`rounded-xl border-2 p-4 text-center transition ${type === 'appreciation' ? 'border-green-500 bg-green-50 text-green-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}
                >
                  <span className="block text-2xl mb-1">🙌</span>
                  <span className="text-sm font-semibold">Appreciate</span>
                </button>
              </div>
            </div>

            {/* Aho bandika ubutumwa */}
            <div>
              <label className="mb-1 block text-sm font-bold text-[#101B3F]">Your Message</label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                rows={5}
                placeholder={
                  type === 'comment' ? "What is on your mind?" :
                  type === 'idea' ? "What feature should we add to HAFI?" :
                  "Who or what are you thanking us for today?"
                }
                className="w-full rounded-xl border border-gray-300 p-4 focus:border-[#2457FF] focus:outline-none focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading || !content.trim()}
              className="w-full rounded-xl bg-[#2457FF] py-4 font-bold text-white hover:bg-blue-700 disabled:opacity-50 transition shadow-lg shadow-blue-500/30"
            >
              {loading ? 'Sending...' : 'Send to HAFI Team'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
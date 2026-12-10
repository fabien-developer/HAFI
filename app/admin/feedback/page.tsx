'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminFeedback() {
  const [loading, setLoading] = useState(true);
  const [feedbacks, setFeedbacks] = useState<any[]>([]);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [message, setMessage] = useState('');

  async function loadFeedbacks() {
    const { data, error } = await supabase
      .from('feedbacks')
      .select('*, profiles(full_name, phone)')
      .order('created_at', { ascending: false });
    
    if (!error && data) {
      setFeedbacks(data);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadFeedbacks();
  }, []);

  async function handleReply(id: string) {
    if (!replyText.trim()) return;
    setMessage('');

    const { error } = await supabase
      .from('feedbacks')
      .update({ admin_reply: replyText, status: 'reviewed' })
      .eq('id', id);

    if (error) {
      setMessage('Error: ' + error.message);
    } else {
      setMessage('Reply sent successfully!');
      setReplyingTo(null);
      setReplyText('');
      await loadFeedbacks(); // Ongera uzanire ibishya
    }
  }

  if (loading) return <p className="font-semibold text-[#101B3F]">Loading Feedback...</p>;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-black text-[#101B3F]">Feedback Inbox</h1>
      <p className="mt-2 text-gray-600 mb-8">Read and reply to comments, ideas, and appreciations from users.</p>

      {message && <div className="mb-6 rounded-lg bg-blue-50 p-3 text-sm font-bold text-[#2457FF]">{message}</div>}

      {feedbacks.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center shadow-sm">
          <div className="text-5xl mb-4">📭</div>
          <h2 className="text-xl font-bold text-[#101B3F] mb-2">No feedback yet</h2>
          <p className="text-gray-500">When users leave comments or ideas, they will appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {feedbacks.map((fb) => (
            <div key={fb.id} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 ${
                    fb.type === 'idea' ? 'bg-orange-100 text-orange-700' :
                    fb.type === 'appreciation' ? 'bg-green-100 text-green-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {fb.type}
                  </span>
                  <p className="text-sm font-semibold text-gray-700">
                    From: {fb.profiles?.full_name || 'Unknown User'} ({fb.profiles?.phone || 'No phone'})
                  </p>
                </div>
                <span className="text-xs text-gray-400">
                  {new Date(fb.created_at).toLocaleString()}
                </span>
              </div>

              <p className="text-gray-800 bg-gray-50 p-4 rounded-xl border border-gray-100">{fb.content}</p>

              {/* Niba hari igisubizo cyatanzwe */}
              {fb.admin_reply && (
                <div className="mt-4 rounded-xl bg-blue-50 p-4 border border-blue-100">
                  <p className="text-xs font-bold text-[#2457FF] mb-1">Your Reply:</p>
                  <p className="text-sm text-gray-700">{fb.admin_reply}</p>
                </div>
              )}

              {/* Aho Admin yandikira igisubizo */}
              {replyingTo === fb.id ? (
                <div className="mt-4">
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    rows={3}
                    placeholder="Write your reply here..."
                    className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-[#2457FF] focus:outline-none"
                  />
                  <div className="mt-2 flex gap-2">
                    <button onClick={() => handleReply(fb.id)} className="rounded-lg bg-[#2457FF] px-4 py-2 text-sm font-bold text-white hover:bg-blue-700">Send Reply</button>
                    <button onClick={() => setReplyingTo(null)} className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-300">Cancel</button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => { setReplyingTo(fb.id); setReplyText(fb.admin_reply || ''); }}
                  className="mt-4 text-sm font-bold text-[#2457FF] hover:underline"
                >
                  {fb.admin_reply ? 'Edit Reply' : 'Reply to this'}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
'use client';
import { BackButton } from '@/components/back-button';
import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { PageBanner } from '@/components/page-banner';

function MessagesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const listingIdParam = searchParams.get('listing');
  const providerIdParam = searchParams.get('provider');
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [conversations, setConversations] = useState<any[]>([]);
  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.replace('/login'); return; }
      setUser(user);
      if (listingIdParam && providerIdParam) {
        const { data: existing } = await supabase.from('conversations').select('id').eq('listing_id', listingIdParam).eq('buyer_id', user.id).eq('provider_id', providerIdParam).maybeSingle();
        if (existing) setActiveConvId(existing.id);
        else {
          const { data: created } = await supabase.from('conversations').insert({ listing_id: listingIdParam, buyer_id: user.id, provider_id: providerIdParam }).select('id').single();
          if (created) setActiveConvId(created.id);
        }
      }
      const { data } = await supabase.from('conversations').select('*, listings(title), providers(display_name)').order('created_at', { ascending: false });
      if (data) setConversations(data);
      setLoading(false);
    })();
  }, [router, listingIdParam, providerIdParam]);

  useEffect(() => {
    if (!activeConvId) return;
    (async () => {
      const { data } = await supabase.from('messages').select('*').eq('conversation_id', activeConvId).order('created_at', { ascending: true });
      if (data) setMessages(data);
    })();
    const channel = supabase.channel(`chat-${activeConvId}`).on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: `conversation_id=eq.${activeConvId}` }, (payload) => {
      setMessages((prev) => prev.some((m) => m.id === payload.new.id) ? prev : [...prev, payload.new]);
    }).subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [activeConvId]);

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!newMessage.trim() || !activeConvId || !user) return;
    setSending(true);
    const content = newMessage.trim();
    setNewMessage('');
    const { error } = await supabase.from('messages').insert({ conversation_id: activeConvId, sender_id: user.id, content });
    if (error) alert(error.message);
    setSending(false);
  }

  if (loading) return <div className="flex min-h-screen items-center justify-center bg-[#F3F6FF]"><p className="font-bold">Loading...</p></div>;
  const activeConv = conversations.find((c) => c.id === activeConvId);

  return (
    <main className="bg-[#F3F6FF] min-h-screen pb-24">
      <PageBanner
        title="Messages"
        subtitle="Chat directly with property owners and restaurants."
        imageUrl="https://images.unsplash.com/photo-1587560699334-cc4ff634909a?auto=format&fit=crop&w=1600&q=80"
      />
      <div className="mx-auto max-w-6xl px-4 py-6">
        <Link href="/me" className="text-sm font-semibold text-[#2457FF]">? <BackButton /></Link>
        <div className="mt-4 flex rounded-2xl bg-white shadow-sm border overflow-hidden h-[60vh]">
          <aside className="w-1/3 border-r bg-gray-50 overflow-y-auto">
            <div className="p-4 border-b font-bold">Conversations ({conversations.length})</div>
            {conversations.map((c) => (
              <button key={c.id} onClick={() => setActiveConvId(c.id)} className={`w-full text-left p-4 border-b transition ${activeConvId === c.id ? 'bg-blue-50 border-l-4 border-l-[#2457FF]' : 'bg-white hover:bg-gray-50'}`}>
                <p className="font-bold text-sm">{c.providers?.display_name || 'Provider'}</p>
                <p className="text-xs text-gray-500">{c.listings?.title || 'Inquiry'}</p>
              </button>
            ))}
          </aside>
          <section className="flex-1 flex flex-col">
            {!activeConv ? (
              <div className="flex-1 flex items-center justify-center text-gray-400">Hitamo ikiganiro.</div>
            ) : (
              <>
                <div className="p-4 bg-white border-b font-bold">{activeConv.listings?.title || 'Conversation'}</div>
                <div className="flex-1 p-6 overflow-y-auto space-y-3">
                  {messages.map((m) => {
                    const isMe = m.sender_id === user?.id;
                    return (
                      <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[70%] rounded-2xl px-4 py-2 text-sm ${isMe ? 'bg-[#2457FF] text-white' : 'bg-white border'}`}>{m.content}</div>
                      </div>
                    );
                  })}
                </div>
                <form onSubmit={sendMessage} className="p-4 border-t flex gap-2">
                  <input value={newMessage} onChange={(e) => setNewMessage(e.target.value)} placeholder="Andika ubutumwa..." className="flex-1 rounded-lg border px-4 py-2 text-sm" />
                  <button disabled={sending || !newMessage.trim()} className="rounded-lg bg-[#2457FF] px-6 py-2 text-sm font-bold text-white disabled:opacity-50">Send</button>
                </form>
              </>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

export default function MessagesPage() {
  return <Suspense fallback={<div className="p-10 text-center font-bold">Loading...</div>}><MessagesContent /></Suspense>;
}


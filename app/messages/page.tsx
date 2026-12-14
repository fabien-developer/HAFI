'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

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

  // 1. Kumenya umukoresha n'uko atangiza ikiganiro gishya
  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.replace('/login');
        return;
      }
      setUser(user);

      // Niba yaje avuye kuri listing (guhamagara umucuruzi)
      if (listingIdParam && providerIdParam) {
        const { data: existing } = await supabase
          .from('conversations')
          .select('id')
          .eq('listing_id', listingIdParam)
          .eq('buyer_id', user.id)
          .eq('provider_id', providerIdParam)
          .maybeSingle();

        if (existing) {
          setActiveConvId(existing.id);
        } else {
          const { data: created } = await supabase
            .from('conversations')
            .insert({
              listing_id: listingIdParam,
              buyer_id: user.id,
              provider_id: providerIdParam,
            })
            .select('id')
            .single();
          if (created) setActiveConvId(created.id);
        }
      }

      await loadConversations(user.id);
      setLoading(false);
    })();
  }, [router, listingIdParam, providerIdParam]);

  // 2. Kuzana ibiganiro byose bya uyu mukoresha
  async function loadConversations(userId: string) {
    const { data } = await supabase
      .from('conversations')
      .select('*, listings(title), providers(display_name, profile_id)')
      .order('created_at', { ascending: false });

    if (data) {
      setConversations(data);
      if (!activeConvId && data.length > 0 && !listingIdParam) {
        setActiveConvId(data[0].id);
      }
    }
  }

  // 3. Kuzana ubutumwa bwa conversation yahiswemo + Realtime
  useEffect(() => {
    if (!activeConvId) return;

    (async () => {
      const { data } = await supabase
        .from('messages')
        .select('*')
        .eq('conversation_id', activeConvId)
        .order('created_at', { ascending: true });
      if (data) setMessages(data);
    })();

    // Realtime listener ku butumwa bushyizweho
    const channel = supabase
      .channel(`chat-${activeConvId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `conversation_id=eq.${activeConvId}`,
        },
        (payload) => {
          setMessages((prev) => {
            if (prev.some((m) => m.id === payload.new.id)) return prev;
            return [...prev, payload.new];
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [activeConvId]);

  // 4. Kohereza ubutumwa
  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!newMessage.trim() || !activeConvId || !user) return;

    setSending(true);
    const content = newMessage.trim();
    setNewMessage('');

    const { error } = await supabase.from('messages').insert({
      conversation_id: activeConvId,
      sender_id: user.id,
      content,
    });

    if (error) {
      alert('Error: ' + error.message);
    }
    setSending(false);
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F3F6FF]">
        <p className="font-bold text-[#101B3F]">Loading Messages...</p>
      </div>
    );
  }

  const activeConv = conversations.find((c) => c.id === activeConvId);

  return (
    <main className="min-h-screen bg-[#F3F6FF] p-4 md:p-8">
      <div className="mx-auto max-w-6xl h-[85vh] flex flex-col">
        <div className="mb-4 flex justify-between items-center">
          <Link href="/portal" className="text-sm font-semibold text-[#2457FF] hover:underline">
            ← Back to Dashboard
          </Link>
          <h1 className="text-2xl font-black text-[#101B3F]">Messages</h1>
          <div className="w-24"></div>
        </div>

        <div className="flex-1 flex rounded-2xl bg-white shadow-sm border border-gray-200 overflow-hidden">
          
          {/* Ibumoso: Urutonde rw'ibiganiro */}
          <aside className="w-1/3 border-r border-gray-200 bg-gray-50 overflow-y-auto flex flex-col">
            <div className="p-4 border-b border-gray-200 font-bold text-[#101B3F] bg-white">
              Conversations ({conversations.length})
            </div>
            {conversations.length === 0 ? (
              <div className="p-6 text-center text-sm text-gray-500">
                Nta biganiro ufite. Jya ku nzu cyangwa resitora ukande "Message Provider".
              </div>
            ) : (
              conversations.map((c) => {
                const otherName = c.buyer_id === user?.id
                  ? c.providers?.display_name || 'Provider'
                  : 'Buyer';
                return (
                  <button
                    key={c.id}
                    onClick={() => setActiveConvId(c.id)}
                    className={`w-full text-left p-4 border-b border-gray-100 transition ${
                      activeConvId === c.id ? 'bg-blue-50 border-l-4 border-l-[#2457FF]' : 'bg-white hover:bg-gray-50'
                    }`}
                  >
                    <p className="font-bold text-sm text-[#101B3F] truncate">
                      {otherName}
                    </p>
                    <p className="text-xs text-gray-500 truncate mt-1">
                      {c.listings?.title || 'General Inquiry'}
                    </p>
                  </button>
                );
              })
            )}
          </aside>

          {/* Iburyo: Chat Window */}
          <section className="flex-1 flex flex-col bg-[#F8FAFC]">
            {!activeConv ? (
              <div className="flex-1 flex items-center justify-center text-gray-400">
                Hitamo ikiganiro ku ruhande rw'ibumoso.
              </div>
            ) : (
              <>
                <div className="p-4 bg-white border-b border-gray-200">
                  <p className="font-bold text-[#101B3F]">
                    {activeConv.listings?.title || 'Conversation'}
                  </p>
                  <p className="text-xs text-gray-500">
                    Chat between Buyer & Provider
                  </p>
                </div>

                <div className="flex-1 p-6 overflow-y-auto space-y-3">
                  {messages.length === 0 && (
                    <p className="text-center text-sm text-gray-400 py-10">
                      Nta butumwa buri muri iki kiganiro. Tangira uvuge!
                    </p>
                  )}
                  {messages.map((m) => {
                    const isMe = m.sender_id === user?.id;
                    return (
                      <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                        <div
                          className={`max-w-[70%] rounded-2xl px-4 py-2.5 text-sm ${
                            isMe
                              ? 'bg-[#2457FF] text-white rounded-tr-none'
                              : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none'
                          }`}
                        >
                          <p>{m.content}</p>
                          <p className={`text-[10px] mt-1 ${isMe ? 'text-blue-200' : 'text-gray-400'}`}>
                            {new Date(m.created_at).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <form onSubmit={sendMessage} className="p-4 bg-white border-t border-gray-200 flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Andika ubutumwa..."
                    className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-[#2457FF] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={sending || !newMessage.trim()}
                    className="rounded-lg bg-[#2457FF] px-6 py-2 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-50"
                  >
                    Send
                  </button>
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
  return (
    <Suspense fallback={<div className="p-10 text-center font-bold">Loading...</div>}>
      <MessagesContent />
    </Suspense>
  );
}
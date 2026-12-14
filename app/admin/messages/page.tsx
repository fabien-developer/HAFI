'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminMessages() {
  const [loading, setLoading] = useState(true);
  const [conversations, setConversations] = useState<any[]>([]);
  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [profilesMap, setProfilesMap] = useState<Record<string, any>>({});

  // 1. Kuzana ibiganiro byose + amakuru y'abaguzi
  async function loadConversations() {
    const { data: convs } = await supabase
      .from('conversations')
      .select('*, listings(title), providers(display_name)')
      .order('created_at', { ascending: false });

    if (convs) {
      setConversations(convs);

      // Kuzana profiles z'abaguzi kugira ngo tubone amazina yabo
      const buyerIds = Array.from(new Set(convs.map((c) => c.buyer_id).filter(Boolean)));
      if (buyerIds.length > 0) {
        const { data: profs } = await supabase
          .from('profiles')
          .select('id, full_name, phone')
          .in('id', buyerIds);
        const map: Record<string, any> = {};
        profs?.forEach((p) => { map[p.id] = p; });
        setProfilesMap(map);
      }

      if (!activeConvId && convs.length > 0) {
        setActiveConvId(convs[0].id);
      }
    }
    setLoading(false);
  }

  useEffect(() => {
    loadConversations();
  }, []);

  // 2. Kuzana ubutumwa bw'ikiganiro cyahiswemo + Realtime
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

    // Realtime: Admin abona ubutumwa bushya ako kanya
    const channel = supabase
      .channel(`admin-chat-${activeConvId}`)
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

  if (loading) {
    return <p className="font-semibold text-[#101B3F]">Loading Live Chats...</p>;
  }

  const activeConv = conversations.find((c) => c.id === activeConvId);
  const buyerProfile = activeConv ? profilesMap[activeConv.buyer_id] : null;

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col">
      <div className="mb-4">
        <h1 className="text-3xl font-black text-[#101B3F]">Live Chat Monitor</h1>
        <p className="mt-1 text-gray-600">Supervise all conversations between buyers and providers in real time.</p>
      </div>

      <div className="flex-1 flex rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        {/* Urutonde rw'ibiganiro */}
        <aside className="w-1/3 border-r border-gray-200 bg-gray-50 overflow-y-auto">
          <div className="p-4 border-b border-gray-200 font-bold text-[#101B3F] bg-white">
            Active Conversations ({conversations.length})
          </div>

          {conversations.length === 0 ? (
            <div className="p-6 text-sm text-gray-500 text-center">
              Nta biganiro birimo ubu. Iyo umuguzi avugana n'umucuruzi, bizahita bigaragara hano.
            </div>
          ) : (
            conversations.map((c) => {
              const buyer = profilesMap[c.buyer_id];
              const buyerName = buyer?.full_name || `Buyer (${c.buyer_id?.slice(0, 6)})`;
              const providerName = c.providers?.display_name || 'Provider';

              return (
                <button
                  key={c.id}
                  onClick={() => setActiveConvId(c.id)}
                  className={`w-full text-left p-4 border-b border-gray-100 transition ${
                    activeConvId === c.id
                      ? 'bg-blue-50 border-l-4 border-l-[#2457FF]'
                      : 'bg-white hover:bg-gray-50'
                  }`}
                >
                  <p className="font-bold text-sm text-[#101B3F] truncate">
                    {buyerName} ↔ {providerName}
                  </p>
                  <p className="text-xs text-gray-500 truncate mt-1">
                    Listing: {c.listings?.title || 'General'}
                  </p>
                </button>
              );
            })
          )}
        </aside>

        {/* Aho ubutumwa bugaragarira */}
        <section className="flex-1 flex flex-col bg-[#F8FAFC]">
          {!activeConv ? (
            <div className="flex-1 flex items-center justify-center text-gray-400">
              Hitamo ikiganiro urebe ubutumwa.
            </div>
          ) : (
            <>
              <div className="p-4 border-b border-gray-200 bg-white flex justify-between items-center">
                <div>
                  <p className="font-bold text-[#101B3F]">
                    {buyerProfile?.full_name || 'Buyer'} ↔ {activeConv.providers?.display_name || 'Provider'}
                  </p>
                  <p className="text-xs text-gray-500">
                    Listing: {activeConv.listings?.title || 'General'} · Buyer Phone: {buyerProfile?.phone || 'N/A'}
                  </p>
                </div>
                <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-bold">
                  👁️ Admin Live Monitor
                </span>
              </div>

              <div className="flex-1 p-6 space-y-4 overflow-y-auto">
                {messages.length === 0 && (
                  <p className="text-center text-sm text-gray-400 py-10">
                    Nta butumwa buri muri iki kiganiro.
                  </p>
                )}

                {messages.map((m) => {
                  const isBuyer = m.sender_id === activeConv.buyer_id;
                  const providerProfileId = activeConv.providers?.profile_id;
                  const isProvider = m.sender_id === providerProfileId;

                  return (
                    <div
                      key={m.id}
                      className={`flex flex-col ${isBuyer ? 'items-start' : 'items-end'}`}
                    >
                      <span className="text-[10px] font-bold text-gray-400 mb-1 px-1">
                        {isBuyer
                          ? `Buyer: ${buyerProfile?.full_name || 'User'}`
                          : isProvider
                          ? `Provider: ${activeConv.providers?.display_name}`
                          : 'Participant'}
                      </span>
                      <div
                        className={`max-w-md rounded-2xl p-3 text-sm ${
                          isBuyer
                            ? 'bg-white border border-gray-200 text-gray-800 rounded-tl-none'
                            : 'bg-[#2457FF] text-white rounded-tr-none'
                        }`}
                      >
                        <p>{m.content}</p>
                        <p className={`text-[10px] mt-1 ${isBuyer ? 'text-gray-400' : 'text-blue-200'}`}>
                          {new Date(m.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 bg-white border-t border-gray-200 text-center text-xs text-gray-400 italic">
                Admin Read-Only Mode — Urabona ibiganiro byose gusa, ntubashobora kohereza ubutumwa mu izina ry'abandi.
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
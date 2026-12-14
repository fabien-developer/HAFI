'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminAudit() {
  const [loading, setLoading] = useState(true);
  const [logs, setLogs] = useState<any[]>([]);
  const [profilesMap, setProfilesMap] = useState<Record<string, any>>({});

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('audit_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);

      if (data) {
        setLogs(data);

        const actorIds = Array.from(new Set(data.map((l) => l.actor_id).filter(Boolean)));
        if (actorIds.length > 0) {
          const { data: profs } = await supabase
            .from('profiles')
            .select('id, full_name, phone')
            .in('id', actorIds);

          const map: Record<string, any> = {};
          profs?.forEach((p) => { map[p.id] = p; });
          setProfilesMap(map);
        }
      }
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return <p className="font-semibold text-[#101B3F]">Loading System History...</p>;
  }

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-black text-[#101B3F]">System History & Logs</h1>
      <p className="mt-2 text-gray-600 mb-8">
        Every important action taken by Admins, Providers, and the system.
      </p>

      {logs.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center shadow-sm">
          <div className="text-5xl mb-4">📜</div>
          <h2 className="text-xl font-bold text-[#101B3F] mb-2">History is empty</h2>
          <p className="text-gray-500">
            Approvals, rejections, suspensions, and reports will be logged here automatically.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="divide-y divide-gray-100">
            {logs.map((log) => {
              const actor = profilesMap[log.actor_id];

              return (
                <div key={log.id} className="p-5 hover:bg-gray-50 transition">
                  <div className="flex flex-wrap justify-between items-start gap-2">
                    <div>
                      <span className="inline-block rounded-full bg-[#101B3F] text-white px-3 py-0.5 text-xs font-bold uppercase tracking-wide mr-2">
                        {log.entity_type}
                      </span>
                      <span className="font-bold text-[#101B3F]">
                        {log.action.replaceAll('_', ' ')}
                      </span>
                      <p className="text-sm text-gray-600 mt-1">
                        By: <strong>{actor?.full_name || 'System / Admin'}</strong>
                        {actor?.phone ? ` (${actor.phone})` : ''}
                      </p>
                    </div>
                    <span className="text-xs text-gray-400">
                      {new Date(log.created_at).toLocaleString()}
                    </span>
                  </div>

                  {log.entity_id && (
                    <p className="mt-2 text-xs text-gray-500 font-mono">
                      Entity ID: {log.entity_id}
                    </p>
                  )}

                  {log.new_value && (
                    <pre className="mt-3 rounded-lg bg-gray-50 border border-gray-100 p-3 text-xs text-gray-700 overflow-x-auto">
                      {JSON.stringify(log.new_value, null, 2)}
                    </pre>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
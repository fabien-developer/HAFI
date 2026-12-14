'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminScammers() {
  const [loading, setLoading] = useState(true);
  const [reports, setReports] = useState<any[]>([]);
  const [profilesMap, setProfilesMap] = useState<Record<string, any>>({});
  const [message, setMessage] = useState('');

  async function loadReports() {
    setLoading(true);
    const { data, error } = await supabase
      .from('reports')
      .select('*, listings(title)')
      .order('created_at', { ascending: false });

    if (error) {
      setMessage('Error loading reports: ' + error.message);
      setLoading(false);
      return;
    }

    if (data) {
      setReports(data);

      // Kuzana amazina y'abarega n'abaregwa muri 'profiles'
      const ids = new Set<string>();
      data.forEach((r) => {
        if (r.reporter_id) ids.add(r.reporter_id);
        if (r.reported_profile_id) ids.add(r.reported_profile_id);
      });

      if (ids.size > 0) {
        const { data: profs } = await supabase
          .from('profiles')
          .select('id, full_name, phone')
          .in('id', Array.from(ids));

        const map: Record<string, any> = {};
        profs?.forEach((p) => { map[p.id] = p; });
        setProfilesMap(map);
      }
    }
    setLoading(false);
  }

  useEffect(() => {
    loadReports();
  }, []);

  async function updateReportStatus(id: string, status: 'resolved' | 'dismissed') {
    const { error } = await supabase
      .from('reports')
      .update({ status })
      .eq('id', id);

    if (error) {
      setMessage('Error: ' + error.message);
    } else {
      setMessage(`Report marked as ${status}.`);
      await loadReports();
    }
  }

  if (loading) {
    return <p className="font-semibold text-[#101B3F]">Loading Reports...</p>;
  }

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-black text-[#101B3F]">Reported Scammers & Fraud</h1>
      <p className="mt-2 text-gray-600 mb-6">
        Monitor accounts, listings, or users reported by the community.
      </p>

      {message && (
        <div className="mb-6 rounded-lg bg-blue-50 border border-blue-200 p-3 text-sm font-semibold text-[#2457FF]">
          {message}
        </div>
      )}

      {reports.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center shadow-sm">
          <div className="text-5xl mb-4">🛡️</div>
          <h2 className="text-xl font-bold text-[#101B3F] mb-2">No reports yet</h2>
          <p className="text-gray-500">
            The HAFI community is safe! Any reported users or listings will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {reports.map((r) => {
            const reporter = profilesMap[r.reporter_id];
            const reported = profilesMap[r.reported_profile_id];

            return (
              <div key={r.id} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex flex-wrap justify-between items-start gap-4">
                  <div>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase mb-2 ${
                        r.status === 'open'
                          ? 'bg-red-100 text-red-700'
                          : r.status === 'resolved'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {r.status}
                    </span>

                    <h3 className="font-bold text-lg text-[#101B3F]">
                      Reason: {r.reason}
                    </h3>

                    <p className="text-sm text-gray-600 mt-1">
                      <strong>Reported by:</strong>{' '}
                      {reporter?.full_name || 'Unknown User'} ({reporter?.phone || 'No phone'})
                    </p>

                    {r.reported_profile_id && (
                      <p className="text-sm text-gray-600">
                        <strong>Reported Account:</strong>{' '}
                        {reported?.full_name || 'Unknown'} ({reported?.phone || 'No phone'})
                      </p>
                    )}

                    {r.listing_id && (
                      <p className="text-sm text-gray-600">
                        <strong>Reported Listing:</strong> {r.listings?.title || r.listing_id}
                      </p>
                    )}
                  </div>

                  <span className="text-xs text-gray-400">
                    {new Date(r.created_at).toLocaleString()}
                  </span>
                </div>

                {r.details && (
                  <div className="mt-4 rounded-xl bg-gray-50 p-4 border border-gray-100 text-sm text-gray-800">
                    <strong>Details from reporter:</strong>
                    <p className="mt-1">{r.details}</p>
                  </div>
                )}

                {r.status === 'open' && (
                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => updateReportStatus(r.id, 'resolved')}
                      className="rounded-lg bg-green-600 px-4 py-2 text-xs font-bold text-white hover:bg-green-700"
                    >
                      Mark Resolved
                    </button>
                    <button
                      onClick={() => updateReportStatus(r.id, 'dismissed')}
                      className="rounded-lg bg-gray-200 px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-300"
                    >
                      Dismiss
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
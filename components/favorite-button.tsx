'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export function FavoriteButton({ listingId }: { listingId: string }) {
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { setLoading(false); return; }
      const { data } = await supabase
        .from('favorites')
        .select('id')
        .eq('listing_id', listingId)
        .eq('user_id', user.id)
        .maybeSingle();
      setSaved(!!data);
      setLoading(false);
    })();
  }, [listingId]);

  async function toggle() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.push('/login'); return; }
    if (saved) {
      await supabase.from('favorites').delete().eq('listing_id', listingId).eq('user_id', user.id);
      setSaved(false);
    } else {
      await supabase.from('favorites').insert({ listing_id: listingId, user_id: user.id });
      setSaved(true);
    }
  }

  if (loading) return null;
  return (
    <button
      onClick={toggle}
      className={`mt-2 w-full rounded-lg border py-2 text-center text-sm font-bold transition ${
        saved ? 'border-red-200 bg-red-50 text-red-600' : 'border-gray-200 bg-white text-gray-600 hover:border-red-300'
      }`}
    >
      {saved ? '<Icon name="heart" className="inline h-4 w-4" /> Saved' : '🤍 Save Listing'}
    </button>
  );
}


'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';

export function Uploader({ listingId }: { listingId: string }) {
  const [imgs, setImgs] = useState<{ url: string; path: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function onUp(e: React.ChangeEvent<HTMLInputElement>) {
    const fs = e.target.files;
    if (!fs?.length) return;
    setBusy(true);
    setErr(null);

    for (const f of Array.from(fs)) {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(f.type)) {
        setErr('JPG/PNG/WebP gusa');
        continue;
      }
      if (f.size > 5 * 1024 * 1024) {
        setErr('Max 5MB kuri foto');
        continue;
      }

      const path = `${listingId}/${crypto.randomUUID()}-${f.name}`;
      const { error: upErr } = await supabase.storage
        .from('listing-images')
        .upload(path, f);

      if (upErr) {
        setErr(upErr.message);
        continue;
      }

      const {
        data: { publicUrl },
      } = supabase.storage.from('listing-images').getPublicUrl(path);

      await supabase.from('listing_images').insert({
        listing_id: listingId,
        url: publicUrl,
        storage_path: path,
        is_cover: imgs.length === 0,
      });

      setImgs((p) => [...p, { url: publicUrl, path }]);
    }
    setBusy(false);
  }

  return (
    <div>
      <label className="inline-block cursor-pointer rounded-lg bg-[#FF6B00] px-5 py-2.5 font-semibold text-white">
        {busy ? 'Uploading...' : 'Upload photos'}
        <input type="file" multiple accept="image/*" onChange={onUp} className="hidden" />
      </label>
      {err && <p className="mt-2 text-sm text-red-600">{err}</p>}
      <div className="mt-3 grid grid-cols-3 gap-2">
        {imgs.map((i) => (
          <img key={i.path} src={i.url} alt="" className="h-24 w-full rounded-lg object-cover" />
        ))}
      </div>
    </div>
  );
}
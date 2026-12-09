'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Uploader } from '@/components/uploader';

export default function NewListingPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [providerType, setProviderType] = useState<string | null>(null);
  const [providerId, setProviderId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdId, setCreatedId] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.replace('/login'); return; }

      const { data: p } = await supabase
        .from('providers')
        .select('id, provider_type, verification_status')
        .eq('profile_id', user.id)
        .maybeSingle();

      if (!p) { router.replace('/provider/register'); return; }
      if (p.verification_status !== 'approved') { router.replace('/provider/status'); return; }

      setProviderId(p.id);
      setProviderType(p.provider_type);
      setChecking(false);
    })();
  }, [router]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!providerId || !providerType) return;
    setError(null);
    setSubmitting(true);

    const fd = new FormData(e.currentTarget);
    const listingType = providerType === 'property_owner' ? 'housing' : 'restaurant';

    const base: Record<string, unknown> = {
      provider_id: providerId,
      listing_type: listingType,
      status: 'pending',
      title: String(fd.get('title') || '').trim(),
      description: String(fd.get('description') || '').trim(),
      location: String(fd.get('location') || '').trim(),
      address: String(fd.get('address') || '').trim(),
      contact_phone: String(fd.get('contact_phone') || '').trim(),
      currency: 'RWF',
      price: 0,
    };

    const wa = String(fd.get('contact_whatsapp') || '').trim();
    if (wa) base.contact_whatsapp = wa;

    if (listingType === 'housing') {
      base.category = String(fd.get('category') || 'room');
      base.price = Number(fd.get('price') || 0);
      base.rent_period = String(fd.get('rent_period') || 'month');
      const bd = fd.get('bedrooms'); if (bd) base.bedrooms = Number(bd);
      const ba = fd.get('bathrooms'); if (ba) base.bathrooms = Number(ba);
    } else {
      base.cuisine_type = String(fd.get('cuisine_type') || '').trim();
      base.opening_hours = String(fd.get('opening_hours') || '').trim();
    }

    if (String(base.title).length < 5) { setError('Title igomba kuba nibura inyuguti 5'); setSubmitting(false); return; }
    if (String(base.description).length < 20) { setError('Description igomba kuba nibura inyuguti 20'); setSubmitting(false); return; }

    const { data, error } = await supabase.from('listings').insert(base).select('id').single();
    setSubmitting(false);
    if (error) { setError(error.message); return; }
    setCreatedId(data.id);
  }

  if (checking || !providerType || !providerId) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F3F6FF]">
        <p className="font-semibold text-[#101B3F]">Loading...</p>
      </main>
    );
  }

  if (createdId) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-10">
        <div className="rounded-xl bg-green-50 p-4 text-green-800">
          ✅ Listing yatanzwe! Ongeraho amafoto ubu.
        </div>
        <div className="mt-6"><Uploader listingId={createdId} /></div>
        <button onClick={() => router.push('/provider/listings')} className="mt-6 w-full rounded-lg bg-[#2457FF] py-3 font-semibold text-white">
          Done → My Listings
        </button>
      </main>
    );
  }

  const isHousing = providerType === 'property_owner';

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold text-[#101B3F]">Add new listing</h1>
      <p className="mt-1 text-sm text-gray-600">Izasubizwa na HAFI mbere yo kugaragara ku rubuga.</p>

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <Field label="Title"><input name="title" required minLength={5} className={inputCls} /></Field>
        <Field label="Description"><textarea name="description" required minLength={20} rows={4} className={inputCls} /></Field>

        {isHousing ? (
          <>
            <Field label="Type">
              <select name="category" required defaultValue="room" className={inputCls}>
                <option value="room">Room</option>
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
              </select>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Price (RWF)"><input name="price" type="number" required min={1} className={inputCls} /></Field>
              <Field label="Per">
                <select name="rent_period" required defaultValue="month" className={inputCls}>
                  <option value="month">Month</option>
                  <option value="year">Year</option>
                </select>
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Bedrooms (opt)"><input name="bedrooms" type="number" min={0} className={inputCls} /></Field>
              <Field label="Bathrooms (opt)"><input name="bathrooms" type="number" min={0} className={inputCls} /></Field>
            </div>
          </>
        ) : (
          <>
            <Field label="Cuisine"><input name="cuisine_type" required placeholder="Rwandan, Italian..." className={inputCls} /></Field>
            <Field label="Opening hours"><input name="opening_hours" required placeholder="8:00 - 22:00" className={inputCls} /></Field>
          </>
        )}

        <Field label="Location"><input name="location" required placeholder="Musanze, Cyuve" className={inputCls} /></Field>
        <Field label="Address"><input name="address" required className={inputCls} /></Field>
        <Field label="Contact phone"><input name="contact_phone" required placeholder="+250..." className={inputCls} /></Field>
        <Field label="WhatsApp (optional)"><input name="contact_whatsapp" placeholder="+250..." className={inputCls} /></Field>

        {error && <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}

        <button disabled={submitting} className="w-full rounded-lg bg-[#2457FF] py-3 font-semibold text-white disabled:opacity-60">
          {submitting ? 'Submitting...' : 'Submit for review'}
        </button>
      </form>
    </main>
  );
}

const inputCls = 'w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-[#2457FF] focus:outline-none';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-gray-700">{label}</span>
      {children}
    </label>
  );
}
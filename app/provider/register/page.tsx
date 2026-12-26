'use client';
import { BackButton } from '@/components/back-button';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

const providerTypes = [
  { value: 'property_owner', label: 'Property Owner (Housing)', icon: '??' },
  { value: 'restaurant_owner', label: 'Restaurant Owner', icon: '???' },
  { value: 'shop_owner', label: 'Shop / Boutique', icon: '???' },
  { value: 'supermarket', label: 'Supermarket', icon: '??' },
  { value: 'salon', label: 'Salon / Spa', icon: '??' },
  { value: 'transport', label: 'Transport / Taxi', icon: '??' },
  { value: 'repair', label: 'Repair Services', icon: '??' },
  { value: 'cleaning', label: 'Cleaning Services', icon: '??' },
  { value: 'photography', label: 'Photography / Video', icon: '??' },
  { value: 'catering', label: 'Catering / Food', icon: '??' },
  { value: 'bar', label: 'Bar / Nightlife', icon: '??' },
  { value: 'gym', label: 'Gym / Fitness', icon: '??' },
  { value: 'school', label: 'School / Tutoring', icon: '??' },
  { value: 'health', label: 'Health / Pharmacy', icon: '??' },
  { value: 'other', label: 'Other', icon: '??' },
];

export default function ProviderRegisterPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [providerType, setProviderType] = useState('property_owner');
  const [displayName, setDisplayName] = useState('');
  const [phone, setPhone] = useState('');
  const [bio, setBio] = useState('');
  const [address, setAddress] = useState('');
  const [serviceDescription, setServiceDescription] = useState('');
  const [idFile, setIdFile] = useState<File | null>(null);
  const [rdbFile, setRdbFile] = useState<File | null>(null);
  const [propertyFile, setPropertyFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.replace('/login');
      else setUser(data.user);
    });
  }, [router]);

  async function uploadFile(file: File, folder: string): Promise<string | null> {
    const path = `${folder}/${crypto.randomUUID()}-${file.name}`;
    const { error } = await supabase.storage.from('provider-documents').upload(path, file);
    if (error) { setError(error.message); return null; }
    return path;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    setError('');
    setMessage('');

    let idPath = null, rdbPath = null, propPath = null;
    if (idFile) idPath = await uploadFile(idFile, `${user.id}/id`);
    if (rdbFile) rdbPath = await uploadFile(rdbFile, `${user.id}/rdb`);
    if (propertyFile) propPath = await uploadFile(propertyFile, `${user.id}/property`);

    const { error } = await supabase.from('providers').insert({
      profile_id: user.id,
      provider_type: providerType,
      display_name: displayName.trim(),
      phone: phone.trim(),
      bio: bio.trim(),
      address: address.trim(),
      service_description: serviceDescription.trim(),
      verification_status: 'pending',
      verification_documents: {
        id_document: idPath,
        rdb_certificate: rdbPath,
        property_ownership: propPath,
      },
    });

    setLoading(false);
    if (error) setError(error.message);
    else setMessage('Byagenze neza! Provider application yoherejwe kuri Admin.');
  }

  return (
    <main className="min-h-screen bg-[#F3F6FF] py-12 px-4">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm font-semibold text-[#2457FF]">? <BackButton /></Link>
        <h1 className="mt-2 text-3xl font-black text-[#101B3F]">Become a Provider</h1>
        <p className="mt-2 text-gray-600">Register your business. Admin will review your documents.</p>

        {message && <div className="mt-4 rounded-xl bg-green-50 p-4 text-sm font-medium text-green-700">{message}</div>}
        {error && <div className="mt-4 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700">{error}</div>}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5 bg-white p-8 rounded-2xl shadow-sm border">
          <div>
            <label className="block text-sm font-bold mb-2">What service do you provide?</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {providerTypes.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setProviderType(t.value)}
                  className={`rounded-xl border-2 p-3 text-center text-xs font-bold transition ${providerType === t.value ? 'border-[#2457FF] bg-blue-50 text-[#2457FF]' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}
                >
                  <span className="block text-xl mb-1">{t.icon}</span>
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold mb-1">Business / Display Name</label>
            <input value={displayName} onChange={(e) => setDisplayName(e.target.value)} required className="w-full rounded-lg border px-4 py-3" placeholder="e.g. Ineza Apartments" />
          </div>

          <div>
            <label className="block text-sm font-bold mb-1">Phone</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} required className="w-full rounded-lg border px-4 py-3" placeholder="+250..." />
          </div>

          <div>
            <label className="block text-sm font-bold mb-1">Bio (optional)</label>
            <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={3} className="w-full rounded-lg border px-4 py-3" placeholder="Tell us about your business" />
          </div>

          <div>
            <label className="block text-sm font-bold mb-1">Address (optional)</label>
            <input value={address} onChange={(e) => setAddress(e.target.value)} className="w-full rounded-lg border px-4 py-3" placeholder="Musanze, Cyuve..." />
          </div>

          <div>
            <label className="block text-sm font-bold mb-1">Service Description (optional)</label>
            <textarea value={serviceDescription} onChange={(e) => setServiceDescription(e.target.value)} rows={3} className="w-full rounded-lg border px-4 py-3" placeholder="Describe what you offer" />
          </div>

          <div className="space-y-3 border-t pt-4">
            <p className="font-bold text-sm">Verification Documents (optional but recommended)</p>
            <FileInput label="ID Document" onChange={setIdFile} />
            <FileInput label="RDB Certificate" onChange={setRdbFile} />
            <FileInput label="Property / Business Ownership Document" onChange={setPropertyFile} />
          </div>

          <button type="submit" disabled={loading} className="w-full rounded-xl bg-[#2457FF] py-4 font-bold text-white disabled:opacity-50">
            {loading ? 'Submitting...' : 'Submit for Review'}
          </button>
        </form>
      </div>
    </main>
  );
}

function FileInput({ label, onChange }: { label: string; onChange: (f: File | null) => void }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <input type="file" accept="image/*,.pdf" onChange={(e) => onChange(e.target.files?.[0] || null)} className="mt-1 block w-full text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-[#2457FF] file:px-4 file:py-2 file:text-white" />
    </label>
  );
}


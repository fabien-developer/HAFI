import Link from 'next/link';

export const metadata = { title: 'Privacy Policy - HAFI' };

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <Link href="/" className="text-sm font-semibold text-[#2457FF]">← Back to HAFI</Link>
      <h1 className="mt-2 text-3xl font-black text-[#101B3F]">Privacy Policy</h1>
      <div className="mt-6 space-y-4 text-sm leading-7 text-gray-700">
        <p>HAFI yubaha umutekano w'amakuru yawe bwite. Iyi politiki isobanura uko dukusanya, dukoresha, n'uko turinda amakuru yawe.</p>
        <h2 className="text-lg font-bold text-[#101B3F]">1. Amakuru dukusanya</h2>
        <p>Dukusanya amazina, imeyili, nimero ya telefone, n'amafoto y'ibicuruzwa (listings) iyo wiyandikishije cyangwa ushyize ibicuruzwa kuri HAFI.</p>
        <h2 className="text-lg font-bold text-[#101B3F]">2. Uko tuyakoresha</h2>
        <p>Amakuru yawe akoreshwa mu guhuza abaguzi n'abacuruzi, kunoza serivisi, no kurinda umutekano wa platform.</p>
        <h2 className="text-lg font-bold text-[#101B3F]">3. Amakuru y'umucuruzi</h2>
        <p>Nimero ya telefone na WhatsApp by'umucuruzi bigaragara kuri listing kugira ngo abaguzi babashe kuvugana nawe.</p>
        <h2 className="text-lg font-bold text-[#101B3F]">4. Uburenganzira bwawe</h2>
        <p>Ufite uburenganzira bwo gusaba gusibwa cyangwa guhindurwa kw'amakuru yawe muri account yawe (Settings) cyangwa udutumanaho.</p>
        <h2 className="text-lg font-bold text-[#101B3F]">5. Umutekano</h2>
        <p>Dukoresha uburyo bwa Row Level Security (RLS) kuri Supabase kugira ngo amakuru yawe arindwe.</p>
        <p className="text-xs text-gray-500">Last updated: 2026</p>
      </div>
    </main>
  );
}

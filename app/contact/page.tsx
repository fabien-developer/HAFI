import Link from 'next/link';
import { Icon } from '@/components/icon';

export const metadata = { title: 'Contact HAFI' };

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <Link href="/" className="text-sm font-semibold text-[#2457FF]">← Back to HAFI</Link>
      <h1 className="mt-2 text-3xl font-black text-[#101B3F]">Contact HAFI</h1>
      <p className="mt-2 text-gray-600">Ufite ikibazo, igitekerezo, cyangwa ikirego? Twandikire.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <a href="https://wa.me/250790806713" target="_blank" rel="noopener noreferrer" className="rounded-2xl border bg-white p-6 hover:border-[#25D366] transition">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#101B3F]"><Icon name="chat" className="h-5 w-5" /> WhatsApp</h2>
          <p className="mt-1 text-sm text-gray-500">0790806713</p>
        </a>
        <a href="mailto:support@hafi.rw" className="rounded-2xl border bg-white p-6 hover:border-[#2457FF] transition">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#101B3F]"><Icon name="feedback" className="h-5 w-5" /> Email</h2>
          <p className="mt-1 text-sm text-gray-500">support@hafi.rw</p>
        </a>
      </div>

      <div className="mt-8 rounded-2xl border bg-white p-6">
        <h2 className="text-lg font-bold text-[#101B3F]">Uburyo bwihuse</h2>
        <p className="mt-2 text-sm text-gray-600">Injira muri account yawe, jya kuri <Link href="/feedback" className="font-semibold text-[#2457FF] hover:underline">Feedback</Link> utubere ubutumwa kuri Admin.</p>
      </div>
    </main>
  );
}
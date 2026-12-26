import { BackButton } from '@/components/back-button';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#F3F6FF] px-4 text-center">
      <h1 className="text-7xl font-black text-[#2457FF]">404</h1>
      <h2 className="mt-4 text-2xl font-bold text-[#101B3F]">Page not found</h2>
      <p className="mt-2 text-gray-600">Iyi page ntibaho cyangwa yimuwe.</p>
      <Link href="/" className="mt-6 rounded-lg bg-[#2457FF] px-6 py-3 font-bold text-white hover:bg-blue-700">
        <BackButton />
      </Link>
    </main>
  );
}


'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function SearchBar() {
  const router = useRouter();
  const [q, setQ] = useState('');
  const [type, setType] = useState('');

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set('q', q.trim());
    if (type) params.set('type', type);
    router.push(`/search?${params.toString()}`);
  }

  return (
    <form onSubmit={submit} className="flex flex-col sm:flex-row gap-2 bg-white p-2 rounded-2xl shadow-lg border border-gray-100">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search houses, apartments, restaurants..."
        className="flex-1 rounded-xl bg-gray-50 px-4 py-3 text-gray-700 outline-none focus:ring-2 focus:ring-[#2457FF]"
      />
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="rounded-xl bg-gray-50 px-4 py-3 text-gray-700 outline-none"
      >
        <option value="">All</option>
        <option value="housing">Housing</option>
        <option value="restaurant">Restaurants</option>
      </select>
      <button className="rounded-xl bg-[#2457FF] px-6 py-3 font-bold text-white hover:bg-blue-700">
        Search
      </button>
    </form>
  );
}

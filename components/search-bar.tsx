'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function SearchBar() {
  const router = useRouter();
  const [q, setQ] = useState('');
  const [type, setType] = useState('');
  const [location, setLocation] = useState('');

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set('q', q.trim());
    if (type) params.set('type', type);
    if (location.trim()) params.set('location', location.trim());
    router.push(`/search?${params.toString()}`);
  }

  return (
    <form onSubmit={submit} className="flex flex-col md:flex-row gap-2 bg-white p-2 rounded-2xl shadow-2xl border border-gray-100">
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="rounded-xl bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none md:w-40"
      >
        <option value="">All Categories</option>
        <option value="housing">Housing</option>
        <option value="restaurant">Restaurants</option>
      </select>

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search houses, apartments, restaurants, locations..."
        className="flex-1 rounded-xl bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-[#2457FF]"
      />

      <input
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        placeholder="Location (Musanze...)"
        className="rounded-xl bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none md:w-48"
      />

      <button className="rounded-xl bg-[#FF6B00] px-8 py-3 font-bold text-white hover:bg-orange-600 transition">
        Search
      </button>
    </form>
  );
}

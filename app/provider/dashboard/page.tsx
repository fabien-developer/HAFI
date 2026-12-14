'use client';
import Link from 'next/link';

export default function ProviderDashboard() {
  return (
    <main className="min-h-screen bg-[#F3F6FF] p-8">
      <div className="mx-auto max-w-5xl">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black text-[#101B3F]">Provider Center</h1>
            <p className="text-gray-600">Manage your properties, restaurants, and messages.</p>
          </div>
          <Link href="/" className="text-sm font-semibold text-[#2457FF] hover:underline">← Back to HAFI</Link>
        </header>

        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/provider/listings" className="bg-white p-6 rounded-2xl shadow-sm border hover:border-[#2457FF]">
            <h2 className="text-lg font-bold text-[#101B3F] mb-2">My Listings</h2>
            <p className="text-sm text-gray-500">Create, edit, or remove your listings.</p>
          </Link>
          <Link href="/provider/listings/new" className="bg-white p-6 rounded-2xl shadow-sm border hover:border-[#FF6B00]">
            <h2 className="text-lg font-bold text-[#101B3F] mb-2">Add New Listing</h2>
            <p className="text-sm text-gray-500">Post a new house or restaurant today.</p>
          </Link>
          <Link href="/provider/bookings" className="bg-white p-6 rounded-2xl shadow-sm border hover:border-[#2457FF]">
            <h2 className="text-lg font-bold text-[#101B3F] mb-2">Booking Requests</h2>
            <p className="text-sm text-gray-500">Accept or reject buyer booking requests.</p>
          </Link>
          <Link href="/messages" className="bg-white p-6 rounded-2xl shadow-sm border hover:border-[#2457FF]">
            <h2 className="text-lg font-bold text-[#101B3F] mb-2">Messages</h2>
            <p className="text-sm text-gray-500">Reply to buyers interested in your services.</p>
          </Link>
        </div>
      </div>
    </main>
  );
}

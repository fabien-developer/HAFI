'use client';

export default function AdminScammers() {
  return (
    <div>
      <h1 className="text-3xl font-black text-[#101B3F]">Reported Scammers & Fraud</h1>
      <p className="mt-2 text-gray-600 mb-8">Monitor and suspend accounts reported by users.</p>
      
      <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center shadow-sm">
        <div className="text-5xl mb-4">🛡️</div>
        <h2 className="text-xl font-bold text-[#101B3F] mb-2">No scammers reported yet</h2>
        <p className="text-gray-500">The HAFI community is safe! Any reported users will appear here.</p>
      </div>
    </div>
  );
}
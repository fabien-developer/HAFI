'use client';

export default function AdminAudit() {
  return (
    <div>
      <h1 className="text-3xl font-black text-[#101B3F]">System History & Logs</h1>
      <p className="mt-2 text-gray-600 mb-8">Every action taken by Admins and Providers on HAFI.</p>
      
      <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center shadow-sm">
        <div className="text-5xl mb-4">📜</div>
        <h2 className="text-xl font-bold text-[#101B3F] mb-2">History is empty</h2>
        <p className="text-gray-500">Approvals, rejections, and suspensions will be logged here.</p>
      </div>
    </div>
  );
}
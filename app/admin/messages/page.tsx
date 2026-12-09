'use client';

export default function AdminMessages() {
  return (
    <div className="h-[calc(100vh-100px)] flex flex-col">
      <h1 className="text-3xl font-black text-[#101B3F]">Live Chat Monitor</h1>
      <p className="mt-2 text-gray-600 mb-6">Supervise all conversations between buyers and providers.</p>

      <div className="flex-1 flex rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        {/* Urutonde rw'ibiganiro */}
        <div className="w-1/3 border-r border-gray-200 bg-gray-50 overflow-y-auto">
          <div className="p-4 border-b border-gray-200 font-bold text-[#101B3F]">Active Conversations</div>
          <div className="p-4 border-b border-gray-100 bg-white cursor-pointer hover:bg-gray-50">
            <p className="font-bold text-sm text-[#101B3F]">Aline U. & Ineza Apartments</p>
            <p className="text-xs text-gray-500 mt-1 truncate">"Hello, is the apartment still available?"</p>
          </div>
          <div className="p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50">
            <p className="font-bold text-sm text-[#101B3F]">David K. & HAFI Restaurant</p>
            <p className="text-xs text-gray-500 mt-1 truncate">"Do you deliver to Cyuve?"</p>
          </div>
        </div>

        {/* Aho ibiganiro bigaragarira */}
        <div className="flex-1 flex flex-col bg-[#F8FAFC]">
          <div className="p-4 border-b border-gray-200 bg-white flex justify-between items-center">
            <p className="font-bold text-[#101B3F]">Aline U. & Ineza Apartments</p>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-bold">Admin is Watching</span>
          </div>
          
          <div className="flex-1 p-6 space-y-4 overflow-y-auto">
            <div className="flex justify-start">
              <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-tl-none max-w-md text-sm text-gray-700">
                Hello, is the apartment still available?
              </div>
            </div>
            <div className="flex justify-end">
              <div className="bg-[#2457FF] text-white p-3 rounded-2xl rounded-tr-none max-w-md text-sm">
                Yes, it is! When would you like to visit?
              </div>
            </div>
          </div>

          <div className="p-4 bg-white border-t border-gray-200 text-center text-sm text-gray-400 italic">
            Admin mode: Read-only (You cannot reply directly here)
          </div>
        </div>
      </div>
    </div>
  );
}
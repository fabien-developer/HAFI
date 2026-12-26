import Link from 'next/link';

type Provider = {
  id: string;
  display_name: string;
  provider_type: string;
  phone?: string;
  bio?: string | null;
  created_at?: string;
};

export function ProviderCard({ provider }: { provider: Provider }) {
  const initial = provider.display_name?.charAt(0)?.toUpperCase() || 'P';
  return (
    <Link
      href={`/provider/${provider.id}`}
      className="group rounded-2xl border bg-white p-5 hover:shadow-lg transition"
    >
      <div className="flex items-center gap-4">
        <div className="h-16 w-16 rounded-full bg-gradient-to-br from-[#2457FF] to-[#FF6B00] flex items-center justify-center text-2xl font-black text-white">
          {initial}
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-[#101B3F] group-hover:text-[#2457FF]">{provider.display_name}</h3>
          <p className="text-xs text-gray-500">{provider.provider_type.replace('_', ' ')}</p>
          {provider.phone && <p className="text-xs text-gray-600 mt-1">?? {provider.phone}</p>}
        </div>
      </div>
      {provider.bio && <p className="mt-3 text-sm text-gray-600 line-clamp-2">{provider.bio}</p>}
    </Link>
  );
}

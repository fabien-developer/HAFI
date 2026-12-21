import Link from 'next/link';

const trending = ['Apartment', 'Room', 'House', 'Restaurant', 'Musanze', 'Cuisine'];

export function TrendingSearches() {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      <span className="font-bold text-gray-500">?? Trending:</span>
      {trending.map((t) => (
        <Link
          key={t}
          href={`/search?q=${t}`}
          className="rounded-full border border-gray-200 bg-white px-3 py-1 text-gray-600 hover:border-[#2457FF] hover:text-[#2457FF]"
        >
          {t}
        </Link>
      ))}
    </div>
  );
}

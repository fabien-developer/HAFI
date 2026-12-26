import { Icon } from '@/components/icon';
import Link from 'next/link';

type Listing = {
  id: string;
  slug: string;
  title: string;
  location: string;
  price: number;
  currency: string;
  rent_period?: string | null;
  listing_type?: string;
  is_featured?: boolean;
  cuisine_type?: string | null;
  listing_images?: { url: string; is_cover: boolean }[];
};

export function ListingCard({ listing, index = 0 }: { listing: Listing; index?: number }) {
  const cover =
    listing.listing_images?.find((i) => i.is_cover) ?? listing.listing_images?.[0];

  return (
    <Link
      href={`/listings/${listing.slug}`}
      className="group block overflow-hidden rounded-2xl border bg-white transition hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] bg-gray-100">
        {cover ? (
          <img
            src={cover.url}
            alt={listing.title}
            loading={index < 3 ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-cover transition group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-400">No image</div>
        )}

        {listing.is_featured && (
          <span className="absolute left-3 top-3 rounded-full bg-yellow-400 px-2 py-0.5 text-xs font-bold text-[#101B3F]">
            <Icon name="star" className="inline h-4 w-4" /> Featured
          </span>
        )}
        {listing.listing_type === 'housing' && (
          <span className="absolute right-3 top-3 rounded-full bg-[#2457FF] px-2 py-0.5 text-[10px] font-bold text-white">
            Housing
          </span>
        )}
        {listing.listing_type === 'restaurant' && (
          <span className="absolute right-3 top-3 rounded-full bg-[#FF6B00] px-2 py-0.5 text-[10px] font-bold text-white">
            Food
          </span>
        )}
      </div>

      <div className="p-4">
        <p className="font-bold text-[#101B3F] line-clamp-2">{listing.title}</p>
        <p className="mt-1 text-xs text-gray-500">📍 {listing.location}</p>
        {listing.cuisine_type && (
          <p className="mt-1 text-xs font-semibold text-[#2457FF]">{listing.cuisine_type}</p>
        )}
        <p className="mt-2 text-lg font-black text-[#2457FF]">
          {Number(listing.price).toLocaleString()} {listing.currency}
          {listing.rent_period && (
            <span className="text-xs font-normal text-gray-500"> / {listing.rent_period}</span>
          )}
        </p>
      </div>
    </Link>
  );
}


import Link from 'next/link';

export function PageBanner({
  title,
  subtitle,
  imageUrl,
  ctaText,
  ctaHref,
}: {
  title: string;
  subtitle?: string;
  imageUrl: string;
  ctaText?: string;
  ctaHref?: string;
}) {
  return (
    <section className="relative h-64 md:h-80 overflow-hidden">
      <img src={imageUrl} alt={title} className="absolute inset-0 h-full w-full object-cover" loading="eager" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#101B3F]/90 via-[#101B3F]/60 to-transparent"></div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 h-full flex flex-col justify-center">
        <p className="inline-block rounded-full bg-white/20 backdrop-blur px-4 py-1 text-xs font-bold text-white mb-4 w-fit">
          HAFI · Musanze, Rwanda
        </p>
        <h1 className="text-3xl md:text-5xl font-black text-white">{title}</h1>
        {subtitle && <p className="mt-2 text-lg text-gray-200 max-w-2xl">{subtitle}</p>}
        {ctaText && ctaHref && (
          <Link href={ctaHref} className="mt-6 inline-block rounded-full bg-[#FF6B00] px-8 py-3 font-bold text-white hover:bg-orange-600 transition w-fit">
            {ctaText}
          </Link>
        )}
      </div>
    </section>
  );
}

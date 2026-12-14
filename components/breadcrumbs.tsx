import Link from 'next/link';

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1 text-xs text-gray-500">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1">
          {i > 0 && <span>/</span>}
          {item.href ? (
            <Link href={item.href} className="hover:text-[#2457FF]">{item.label}</Link>
          ) : (
            <span className="font-semibold text-[#101B3F]">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function TrustBadges() {
  const badges = [
    { icon: '✅', title: 'Verified Listings', desc: 'Every provider is reviewed by HAFI' },
    { icon: '🔒', title: 'Secure Platform', desc: 'Your data is protected with RLS' },
    { icon: '⚡', title: 'Fast Contact', desc: 'Direct WhatsApp & Call' },
    { icon: '📍', title: 'Musanze First', desc: 'Built locally for our community' },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {badges.map((b) => (
        <div key={b.title} className="rounded-2xl border bg-white p-5 text-center">
          <div className="text-3xl mb-2">{b.icon}</div>
          <h3 className="font-bold text-[#101B3F]">{b.title}</h3>
          <p className="mt-1 text-xs text-gray-500">{b.desc}</p>
        </div>
      ))}
    </div>
  );
}

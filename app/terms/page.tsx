import Link from 'next/link';

export const metadata = { title: 'Terms of Service - HAFI' };

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <Link href="/" className="text-sm font-semibold text-[#2457FF]">← Back to HAFI</Link>
      <h1 className="mt-2 text-3xl font-black text-[#101B3F]">Terms of Service</h1>
      <div className="mt-6 space-y-4 text-sm leading-7 text-gray-700">
        <p>Ukoresheje HAFI, wemera aya mabwiriza. Soma neza mbere yo kwiyandikisha cyangwa gushyira ibicuruzwa.</p>
        <h2 className="text-lg font-bold text-[#101B3F]">1. Icyo HAFI ikora</h2>
        <p>HAFI ihuza abaguzi n'abacuruzi (ba nyiri nzu na resitora). Ntabwo HAFI yishyura cyangwa ikora ubwishingizi bw'ibicuruzwa.</p>
        <h2 className="text-lg font-bold text-[#101B3F]">2. Ibyo umucuruzi akwiye kubahiriza</h2>
        <p>Umucuruzi agomba gutanga amakuru nyayo, amafoto nyayo, n'ibiciro nyabyo. Gushyira ibicuruzwa by'ibinyoma cyangwa uburiganya birahagarikwa.</p>
        <h2 className="text-lg font-bold text-[#101B3F]">3. Kurega no guhagarika</h2>
        <p>Abakoresha bashobora kurega listing cyangwa umucuruzi bishobora kuba uburiganya. Admin afite ububasha bwo kwemeza, kwanga, cyangwa guhagarika account.</p>
        <h2 className="text-lg font-bold text-[#101B3F]">4. Amafaranga</h2>
        <p>Muri MVP, HAFI ntikoresha online payment. Abaguzi n'abacuruzi bakoranira hamwe ubwabo. HAFI ntishobora kubazwa iby'abandi.</p>
        <h2 className="text-lg font-bold text-[#101B3F]">5. Guhindura aya mabwiriza</h2>
        <p>HAFI ishobora guhindura aya mabwiriza igihe cyose. Impinduka zizamenyeshwa kuri iyi page.</p>
        <p className="text-xs text-gray-500">Last updated: 2026</p>
      </div>
    </main>
  );
}

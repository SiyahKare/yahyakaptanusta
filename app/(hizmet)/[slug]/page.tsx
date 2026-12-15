import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { HIZMETLER } from "@/lib/hizmetler";
import { SITE_URL } from "@/lib/site";
import TalepFormu from "@/components/TalepFormu";
import "../hizmet.css";
import { WHATSAPP } from "@/lib/site";

const TABAN = process.env.NEXT_PUBLIC_TABAN ?? "";

export const dynamicParams = false;
export const generateStaticParams = () => HIZMETLER.map((h) => ({ slug: h.slug }));
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const h = HIZMETLER.find((x) => x.slug === slug);
  if (!h) return {};
  const title = `${h.baslik} | Yahya Kaptan Usta`;
  return {
    title, description: h.aciklama, alternates: { canonical: `${SITE_URL}/${h.slug}` },
    openGraph: { title, description: h.aciklama, url: `${SITE_URL}/${h.slug}`, locale: "tr_TR", type: "website" },
  };
}

// Gerçek iş fotoğrafları: public/foto/<slug>/ içine konunca galeri görünür
function fotolar(slug: string): string[] {
  const klasor = path.join(process.cwd(), "public", "foto", slug);
  if (!existsSync(klasor)) return [];
  return readdirSync(klasor).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).map((f) => `${TABAN}/foto/${slug}/${encodeURIComponent(f)}`);
}

export default async function HizmetSayfasi({ params }: Props) {
  const { slug } = await params;
  const h = HIZMETLER.find((x) => x.slug === slug);
  if (!h) notFound();
  const foto = fotolar(h.slug);
  const sema = {
    "@context": "https://schema.org", "@type": "Service", name: h.baslik, serviceType: h.ad,
    description: h.aciklama, areaServed: ["Yahya Kaptan, İzmit", "İzmit", "Kocaeli"],
    provider: { "@type": "Organization", name: "YahyaKaptanUsta", url: SITE_URL },
  };
  return (
    <main className="sayfa">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(sema).replace(/</g, "\\u003c") }} />
      <header className="ust">
        <a href={`${TABAN}/`} className="logo">YahyaKaptanUsta</a>
        <nav aria-label="Hizmetler"><a className="wa" href={`https://wa.me/${WHATSAPP}`}>WhatsApp</a>{HIZMETLER.map((x) => <Link key={x.slug} href={`/${x.slug}`} aria-current={x.slug === h.slug ? "page" : undefined}>{x.ad}</Link>)}</nav>
      </header>
      <h1>{h.baslik}</h1>
      <p>{h.giris}</p>
      <p><a className="cta" href="#talep">Talep bırak</a></p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${TABAN}/gorsel/${h.slug}.svg`} alt={`${h.ad} hizmetini anlatan temsili çizim`} width={640} height={300} />
      <h2>Hangi işlere bakıyoruz?</h2>
      <ul>{h.isler.map((i) => <li key={i}>{i}</li>)}</ul>
      <h2>Fiyatı ne etkiler?</h2>
      <dl>{h.fiyat.map(([b, a]) => <div key={b}><dt>{b}</dt><dd>{a}</dd></div>)}</dl>
      <p>Fiyatı işe başlamadan önce sana bildiririz.</p>
      <h2>Ne kadar sürer?</h2>
      <dl>{h.sure.map(([b, a]) => <div key={b}><dt>{b}</dt><dd>{a}</dd></div>)}</dl>
      <p>Süreler yaklaşıktır, işin durumuna göre değişir.</p>
      <h2>Usta gelmeden</h2>
      <ul>{h.hazirlik.map((i) => <li key={i}>{i}</li>)}</ul>
      {foto.length > 0 && (<>
        <h2>Yaptığımız işlerden</h2>
        <div className="galeri">{foto.map((f, i) => /* eslint-disable-next-line @next/next/no-img-element */ <img key={f} src={f} alt={`${h.ad} işi, fotoğraf ${i + 1}`} loading="lazy" />)}</div>
      </>)}
      <h2>Sık sorulanlar</h2>
      {h.sss.map(([s, c]) => <details key={s}><summary>{s}</summary><p>{c}</p></details>)}
      <h2 id="talep">{h.ad} talebi bırak</h2>
      <TalepFormu hizmet={h.ad} />
      <h2>Diğer hizmetler</h2>
      <ul>{HIZMETLER.filter((x) => x.slug !== h.slug).map((x) => <li key={x.slug}><Link href={`/${x.slug}`}>{x.baslik}</Link></li>)}</ul>
      <footer><a href={`${TABAN}/`}>Ana sayfa</a> · <a href="#talep">Talep bırak</a> · <a href={`https://wa.me/${WHATSAPP}`}>WhatsApp</a> · <a href={`tel:+${WHATSAPP}`}>0532 556 64 96</a></footer>
    </main>
  );
}

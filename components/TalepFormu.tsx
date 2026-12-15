"use client";
import { useState } from "react";
import { WHATSAPP } from "@/lib/site";

const ILCELER = "İzmit Gebze Darıca Çayırova Dilovası Körfez Derince Gölcük Karamürsel Başiskele Kartepe Kandıra".split(" ");

export default function TalepFormu({ hizmet }: { hizmet: string }) {
  const [durum, setDurum] = useState<"bos" | "gidiyor" | "tamam" | "hata">("bos");
  const [mesaj, setMesaj] = useState("");
  async function gonder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const veri = Object.fromEntries(new FormData(e.currentTarget));
    // Statik yayında (GitHub Pages) sunucu yok: talep WhatsApp mesajı olarak hazırlanır
    if (process.env.NEXT_PUBLIC_STATIK === "1") {
      setMesaj(`İŞ TALEBİ\nHizmet: ${hizmet}\nİlçe: ${veri.ilce}\nDetay: ${veri.detay || "-"}\nAd: ${veri.ad}\nTelefon: ${veri.tel}`);
      return;
    }
    setDurum("gidiyor");
    try {
      const r = await fetch("/api/talep", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...veri, hizmet, kaynak: `${location.pathname}${location.search} ${document.referrer}`.trim() }),
      });
      setDurum(r.ok ? "tamam" : "hata");
    } catch { setDurum("hata"); }
  }
  if (mesaj) return (
    <div role="status" className="kutu">
      <p>Henüz gönderilmedi. WhatsApp&apos;ta açıp gönder.</p>
      <p style={{ whiteSpace: "pre-wrap" }}>{mesaj}</p>
      <a className="cta" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mesaj)}`}>WhatsApp&apos;tan gönder</a>
    </div>
  );
  if (durum === "tamam") return <p role="status" className="kutu">Talebin bize ulaştı, seni arayacağız.</p>;
  return (
    <form onSubmit={gonder} className="kutu">
      <label>İlçe<select name="ilce" required defaultValue="İzmit">{ILCELER.map((i) => <option key={i}>{i}</option>)}</select></label>
      <label>Adın<input name="ad" required autoComplete="name" /></label>
      <label>Telefon<input name="tel" type="tel" required autoComplete="tel" pattern="(\D*\d){10,}\D*" title="En az 10 rakam" /></label>
      <label>İşi kısaca yaz<textarea name="detay" rows={3} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="tuzak" />
      <small>Bilgilerin yalnızca talebini karşılamak için kullanılır ve işi yapacak ustayla paylaşılır.</small>
      <button disabled={durum === "gidiyor"}>Talebimi gönder</button>
      {durum === "hata" && <p role="alert">Talep gönderilemedi. <a href={`https://wa.me/${WHATSAPP}`}>WhatsApp&apos;tan</a> yaz.</p>}
    </form>
  );
}

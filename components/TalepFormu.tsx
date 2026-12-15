"use client";
import { useState } from "react";

const ILCELER = "İzmit Gebze Darıca Çayırova Dilovası Körfez Derince Gölcük Karamürsel Başiskele Kartepe Kandıra".split(" ");

export default function TalepFormu({ hizmet }: { hizmet: string }) {
  const [durum, setDurum] = useState<"bos" | "gidiyor" | "tamam" | "hata">("bos");
  async function gonder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const veri = Object.fromEntries(new FormData(e.currentTarget));
    setDurum("gidiyor");
    try {
      const r = await fetch("/api/talep", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...veri, hizmet, kaynak: `${location.pathname}${location.search} ${document.referrer}`.trim() }),
      });
      setDurum(r.ok ? "tamam" : "hata");
    } catch { setDurum("hata"); }
  }
  if (durum === "tamam") return <p role="status" className="kutu">Talebin bize ulaştı, seni arayacağız.</p>;
  return (
    <form onSubmit={gonder} className="kutu">
      <label>İlçe<select name="ilce" required defaultValue="İzmit">{ILCELER.map((i) => <option key={i}>{i}</option>)}</select></label>
      <label>Adın<input name="ad" required autoComplete="name" /></label>
      <label>Telefon<input name="tel" type="tel" required autoComplete="tel" pattern="(\D*\d){10,}\D*" title="En az 10 rakam" /></label>
      <label>İşi kısaca yaz<textarea name="detay" rows={3} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="tuzak" />
      <small>Bilgilerin talebini karşılamak için kaydedilir ve işi yapacak ustayla paylaşılır.</small>
      <button disabled={durum === "gidiyor"}>Talebimi gönder</button>
      {durum === "hata" && <p role="alert">Talep gönderilemedi. Telegram&apos;dan <a href="https://t.me/SiyahKare">@SiyahKare</a> hesabına yaz.</p>}
    </form>
  );
}

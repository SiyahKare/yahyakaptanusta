import Link from "next/link";
import { sorgu } from "@/lib/db";
import { talepGuncelle } from "./actions";

export const dynamic = "force-dynamic";
const DURUMLAR = ["yeni", "arandı", "usta atandı", "tamamlandı", "iptal"];
const tl = (n: number) => n.toLocaleString("tr-TR") + " TL";

export default async function Panel({ searchParams }: { searchParams: Promise<{ durum?: string }> }) {
  const { durum } = await searchParams;
  const talepler = await sorgu(
    `select * from talepler where ($1::text is null or durum=$1) order by id desc limit 200`, [durum ?? null]);
  const ustalar = await sorgu("select id, ad from ustalar order by ad");
  const [ozet] = await sorgu(`select
    count(*) filter (where durum='yeni')::int yeni,
    count(*)::int toplam,
    coalesce(sum(komisyon) filter (where durum='tamamlandı' and odendi),0)::int tahsil,
    coalesce(sum(komisyon) filter (where durum='tamamlandı' and not odendi),0)::int bekleyen
    from talepler`);
  return (
    <main>
      <nav><b>Talepler</b><Link href="/admin/ustalar">Ustalar</Link></nav>
      <div className="ozet">
        <div>Yeni<b>{ozet.yeni}</b></div><div>Toplam<b>{ozet.toplam}</b></div>
        <div>Tahsil edilen<b>{tl(ozet.tahsil)}</b></div><div>Bekleyen komisyon<b>{tl(ozet.bekleyen)}</b></div>
      </div>
      <nav style={{ marginTop: 16 }}>
        <Link href="/admin">Hepsi</Link>
        {DURUMLAR.map((d) => <Link key={d} href={`/admin?durum=${encodeURIComponent(d)}`}>{d}</Link>)}
      </nav>
      {talepler.length === 0 && <p>Bu listede talep yok.</p>}
      {talepler.map((t) => (
        <article key={t.id}>
          <p><b>#{t.id} {t.hizmet}</b> · {t.ilce} · {t.zaman} · {new Date(t.tarih).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" })}</p>
          <p>{t.ad} · <a href={`tel:${t.tel}`}>{t.tel}</a></p>
          <p>{t.detay}</p>
          {t.kaynak && <p><small>Kaynak: {t.kaynak}</small></p>}
          <form action={talepGuncelle} key={JSON.stringify(t)}>
            <input type="hidden" name="id" value={t.id} />
            <select name="durum" defaultValue={t.durum} aria-label="Durum">{DURUMLAR.map((d) => <option key={d}>{d}</option>)}</select>
            <select name="usta_id" defaultValue={t.usta_id ?? ""} aria-label="Usta">
              <option value="">Usta seç</option>{ustalar.map((u) => <option key={u.id} value={u.id}>{u.ad}</option>)}
            </select>
            <input type="number" name="fiyat" placeholder="Fiyat TL" defaultValue={t.fiyat ?? ""} />
            <input type="number" name="komisyon" placeholder="Komisyon TL" defaultValue={t.komisyon ?? ""} />
            <label><input type="checkbox" name="odendi" defaultChecked={t.odendi} /> Komisyon alındı</label>
            <input name="notu" placeholder="Not" defaultValue={t.notu} />
            <button>Kaydet</button>
          </form>
        </article>
      ))}
    </main>
  );
}

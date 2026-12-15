import Link from "next/link";
import { sorgu } from "@/lib/db";
import { ustaEkle } from "../actions";

export const dynamic = "force-dynamic";

export default async function Ustalar() {
  const ustalar = await sorgu("select * from ustalar order by ad");
  return (
    <main>
      <nav><Link href="/admin">Talepler</Link><b>Ustalar</b></nav>
      <form action={ustaEkle} className="ekle">
        <input name="ad" placeholder="Ad" required /><input name="tel" placeholder="Telefon" required />
        <input name="hizmetler" placeholder="Hizmetler (boya, parke)" />
        <input type="number" name="oran" placeholder="Komisyon %" defaultValue={15} />
        <button>Usta ekle</button>
      </form>
      {ustalar.map((u) => (
        <article key={u.id}><p><b>{u.ad}</b> · <a href={`tel:${u.tel}`}>{u.tel}</a></p><p>{u.hizmetler} · %{u.oran}</p></article>
      ))}
    </main>
  );
}

"use server";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { sorgu } from "@/lib/db";
import { yetkili } from "@/lib/auth";

async function kontrol() {
  if (!yetkili((await headers()).get("authorization"))) throw new Error("Yetkisiz");
}
const sayi = (v: FormDataEntryValue | null) => {
  const s = String(v ?? "").trim();
  return s === "" || Number.isNaN(Number(s)) ? null : Math.max(0, Math.round(Number(s)));
};
const yazi = (v: FormDataEntryValue | null) => String(v ?? "").trim().slice(0, 500);

export async function talepGuncelle(f: FormData) {
  await kontrol();
  const usta = sayi(f.get("usta_id")), fiyat = sayi(f.get("fiyat"));
  let komisyon = sayi(f.get("komisyon"));
  // Komisyon boşsa ustanın oranından hesapla
  if (komisyon === null && usta && fiyat !== null) {
    const [u] = await sorgu<{ oran: number }>("select oran from ustalar where id=$1", [usta]);
    if (u) komisyon = Math.round((fiyat * u.oran) / 100);
  }
  await sorgu(
    "update talepler set durum=$1, usta_id=$2, fiyat=$3, komisyon=$4, odendi=$5, notu=$6 where id=$7",
    [yazi(f.get("durum")), usta, fiyat, komisyon, f.get("odendi") === "on", yazi(f.get("notu")), sayi(f.get("id"))]);
  revalidatePath("/admin");
}

export async function ustaEkle(f: FormData) {
  await kontrol();
  const ad = yazi(f.get("ad")), tel = yazi(f.get("tel"));
  if (!ad || !tel) return;
  await sorgu("insert into ustalar(ad,tel,hizmetler,oran) values($1,$2,$3,$4)",
    [ad, tel, yazi(f.get("hizmetler")), Math.min(sayi(f.get("oran")) ?? 15, 100)]);
  revalidatePath("/admin/ustalar");
}

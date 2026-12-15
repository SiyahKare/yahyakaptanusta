import { sorgu } from "@/lib/db";

const al = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b) return Response.json({ hata: "Geçersiz istek" }, { status: 400 });
  if (b.website) return Response.json({ ok: true }); // bot tuzağı

  const t = {
    hizmet: al(b.hizmet, 60), ilce: al(b.ilce, 40), zaman: al(b.zaman, 40),
    detay: al(b.detay, 1000), ad: al(b.ad, 80), tel: al(b.tel, 25), kaynak: al(b.kaynak, 200),
  };
  if (!t.hizmet || !t.ilce || !t.ad || t.tel.replace(/\D/g, "").length < 10)
    return Response.json({ hata: "Eksik bilgi" }, { status: 400 });

  // Aynı numaradan 10 dakikada en fazla 3 talep
  const [{ n }] = await sorgu<{ n: number }>(
    "select count(*)::int n from talepler where tel=$1 and tarih > now() - interval '10 minutes'", [t.tel]);
  if (n >= 3) return Response.json({ hata: "Çok fazla istek" }, { status: 429 });

  const [{ id }] = await sorgu<{ id: number }>(
    `insert into talepler(hizmet,ilce,zaman,detay,ad,tel,kaynak)
     values($1,$2,$3,$4,$5,$6,$7) returning id`,
    [t.hizmet, t.ilce, t.zaman, t.detay, t.ad, t.tel, t.kaynak]);

  await bildir(`Yeni talep #${id}\n${t.hizmet} / ${t.ilce} / ${t.zaman}\n${t.ad} ${t.tel}\n${t.detay}`);
  return Response.json({ ok: true, id });
}

async function bildir(text: string) {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = process.env;
  if (!token || !chat) return;
  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text }), signal: AbortSignal.timeout(5000),
    });
  } catch (e) {
    console.error("Telegram bildirimi gitmedi", (e as Error).name); // talep zaten kayıtlı
  }
}

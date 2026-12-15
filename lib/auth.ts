// Admin şifresi ADMIN_SIFRE ortam değişkeninden gelir. Tanımlı değilse panel kapalıdır.
export function yetkili(authorization: string | null): boolean {
  const sifre = process.env.ADMIN_SIFRE;
  if (!sifre || !authorization?.startsWith("Basic ")) return false;
  return authorization.slice(6) === Buffer.from(`admin:${sifre}`).toString("base64");
}

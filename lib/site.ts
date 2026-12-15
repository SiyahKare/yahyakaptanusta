// Alan adı alınınca SITE_URL ortam değişkenine yaz (ör. https://ornek.com)
export const SITE_URL = (process.env.SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")).replace(/\/$/, "");

export const WHATSAPP = "905325566496";

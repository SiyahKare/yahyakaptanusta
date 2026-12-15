import type { MetadataRoute } from "next";
import { HIZMETLER } from "@/lib/hizmetler";
import { SITE_URL } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/` }, ...HIZMETLER.map((h) => ({ url: `${SITE_URL}/${h.slug}` }))];
}

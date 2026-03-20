import type { MetadataRoute } from "next";
import { providers } from "@/lib/data";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://clinic-demo.up.railway.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const providerUrls = providers.map((p) => ({
    url: `${BASE}/providers/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    { url: BASE, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/services`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/providers`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/patients`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    ...providerUrls,
  ];
}

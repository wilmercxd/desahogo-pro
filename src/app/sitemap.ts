import { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { SITE_MODIFIED, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const modified = new Date(SITE_MODIFIED);

  return [
    {
      url: SITE_URL,
      lastModified: modified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/guias`,
      lastModified: modified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...guides.map((g) => ({
      url: `${SITE_URL}/guias/${g.slug}`,
      lastModified: new Date(g.modified),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${SITE_URL}/disclaimer`,
      lastModified: modified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/privacidad`,
      lastModified: modified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/terminos`,
      lastModified: modified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}

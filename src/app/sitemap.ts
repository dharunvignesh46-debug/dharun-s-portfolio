import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dharun-s-portfolio-beta.vercel.app";

  return [
    {
      url: siteUrl,
      lastModified: "2026-12-03",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}

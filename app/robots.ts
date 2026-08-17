import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tae-dong-gwan.vercel.app";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/reservas",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

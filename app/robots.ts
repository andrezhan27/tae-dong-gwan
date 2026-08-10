import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://shifu-ramen-expo.vercel.app";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/reservas",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

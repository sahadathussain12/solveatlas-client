import type { MetadataRoute } from "next";

// Robots: public pages can be indexed; private areas cannot.
export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://solveatlas-client.vercel.app";
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/dashboard", "/login", "/register", "/forgot-password", "/problems/new"],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}

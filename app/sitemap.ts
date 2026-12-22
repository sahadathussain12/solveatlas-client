import type { MetadataRoute } from "next";
import { getProblems } from "@/lib/api";

// Sitemap: public pages + real problem pages from the API.
// If the API is down, public pages still list (no fake URLs).
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://solveatlas-client.vercel.app";
  const pages = ["", "/explore", "/solutions", "/experts", "/categories", "/about", "/contact", "/terms", "/privacy"];
  const entries: MetadataRoute.Sitemap = pages.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: path === "" || path === "/explore" ? "daily" : "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
  try {
    const { problems } = await getProblems({ sort: "latest", limit: 100 });
    for (const p of problems) {
      entries.push({
        url: `${base}/problems/${p._id}`,
        lastModified: p.updatedAt || p.createdAt,
        changeFrequency: "weekly",
        priority: 0.6,
      });
    }
  } catch {
    // API unreachable during build/request: keep the static pages only.
  }
  return entries;
}

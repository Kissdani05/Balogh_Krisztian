import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: "https://bdsystem.hu/sitemap.xml",
    host: "https://bdsystem.hu"
  };
}

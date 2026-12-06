import type { MetadataRoute } from "next";
import { IS_PAGES_PREVIEW, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (IS_PAGES_PREVIEW) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/lapor/latihan", "/_styleguide", "/api/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

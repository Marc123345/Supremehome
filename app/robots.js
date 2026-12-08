import { site } from "@/lib/site"

export default function robots() {
    if (!site.launched) return { rules: [{ userAgent: "*", disallow: "/" }], sitemap: `${site.url}/sitemap.xml` }
    return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${site.url}/sitemap.xml` }
}

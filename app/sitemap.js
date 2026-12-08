import { site } from "@/lib/site"
import { SYSTEMS, SUBSTRATES, LOCATIONS } from "@/lib/content"
import { POSTS } from "@/lib/blog"

export default function sitemap() {
    const paths = [
        "/", "/systems/", ...SYSTEMS.map((s) => `/systems/${s.slug}/`),
        "/substrates/", ...SUBSTRATES.map((s) => `/substrates/${s.slug}/`),
        "/illinois-commercial-roof-cost-calculator/",
        "/locations/", ...LOCATIONS.map((l) => `/locations/${l.slug}/`),
        "/commercial-roof-inspection-protocol/", "/section-179-roofing-tax-deduction-illinois/", "/contact/",
        "/projects/", "/blog/", ...POSTS.map((p) => `/blog/${p.slug}/`),
        "/site-map/",
    ]
    return paths.map((p) => ({ url: site.url + p, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }))
}

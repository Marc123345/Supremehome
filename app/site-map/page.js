import Link from "next/link"
import { site } from "@/lib/site"
import { meta } from "@/lib/seo"
import { SYSTEMS, SUBSTRATES, LOCATIONS } from "@/lib/content"
import { POSTS } from "@/lib/blog"
import PageHero from "@/components/dl/PageHero"
import { LEGAL_LINKS } from "@/components/dl/LegalPage"
import { RESOURCES } from "@/components/dl/nav"

const path = "/site-map/"
export const metadata = meta({ title: `Sitemap | ${site.name}`, description: `Every page on the ${site.name} website in one list: roof systems, roof types, Illinois markets, resources and company pages.`, path })

// Readable page list for visitors. Search engines use /sitemap.xml (app/sitemap.js);
// keep both in step when pages are added.
const GROUPS = [
    { h: "Main pages", links: [{ href: "/", label: "Home" }, { href: "/projects/", label: "Our Work" }, { href: "/blog/", label: "Blog" }, { href: "/contact/", label: "Contact & site audit" }] },
    { h: "Roof systems", links: [{ href: "/systems/", label: "All roof systems" }, ...SYSTEMS.map((s) => ({ href: `/systems/${s.slug}/`, label: s.name }))] },
    { h: "Roof types", links: [{ href: "/substrates/", label: "All roof types" }, ...SUBSTRATES.map((s) => ({ href: `/substrates/${s.slug}/`, label: s.name }))] },
    { h: "Illinois markets", links: [{ href: "/locations/", label: "All locations" }, ...LOCATIONS.map((l) => ({ href: `/locations/${l.slug}/`, label: l.name }))] },
    { h: "Resources", links: RESOURCES },
    { h: "Blog articles", links: POSTS.map((p) => ({ href: `/blog/${p.slug}/`, label: p.title })) },
    { h: "Website policies", links: LEGAL_LINKS },
]

export default function SiteMap() {
    return (
        <>
            <PageHero crumbs={[{ name: "Sitemap", path }]} eyebrow="Site index" h1="Sitemap" sub="Every page on our website in one place." image={null} cta={false} />
            <section className="dl-sec">
                <div className="shell grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                    {GROUPS.map((g) => (
                        <div key={g.h}>
                            <h2 className="mb-3 font-display text-[1.5rem] leading-[1.1]">{g.h}</h2>
                            <ul>
                                {g.links.map((l) => (
                                    <li key={l.href}>
                                        <Link href={l.href} className="flex min-h-[44px] items-center border-b border-[var(--border)] font-[600] text-[var(--ink)] hover:text-[var(--accent)]">{l.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="shell mt-12">
                    <p className="border-t border-[var(--border)] pt-6 text-[1rem] text-[var(--text-muted)]">
                        For search engines: <a href="/sitemap.xml" className="font-[600] text-[var(--accent)] underline underline-offset-4">XML sitemap (sitemap.xml)</a>
                    </p>
                </div>
            </section>
        </>
    )
}

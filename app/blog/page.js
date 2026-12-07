import Link from "next/link"
import { meta, graph, breadcrumbSchema, abs } from "@/lib/seo"
import { POSTS, formatDate } from "@/lib/blog"
import PageHero from "@/components/dl/PageHero"
import CtaBand from "@/components/dl/CtaBand"
import JsonLd from "@/components/dl/JsonLd"

const path = "/blog/"
export const metadata = meta({
    title: "Commercial Roof Coating Blog | Illinois Restoration Guides | Drylanders",
    description: "Guides for Illinois facility managers on commercial roof coating costs, silicone vs. acrylic, leak diagnostics, freeze-thaw damage and the coating season.",
    path,
})

export default function Blog() {
    const [lead, ...rest] = POSTS
    const list = {
        "@type": "Blog",
        "@id": abs(path + "#blog"),
        name: "Drylanders Commercial Roof Coating Blog",
        url: abs(path),
        blogPost: POSTS.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: abs(`/blog/${p.slug}/`), datePublished: p.date })),
    }
    return (
        <>
            <JsonLd data={graph(breadcrumbSchema([{ name: "Blog", path }]), list)} />
            <PageHero crumbs={[{ name: "Blog", path }]} eyebrow="Guides for Illinois Facility Managers" h1="Commercial Roof Coating Blog"
                sub="Plain answers on cost, coating chemistry, leak diagnostics and timing, written for the people who own and run Illinois commercial and industrial roofs." image="commercial-towers" cta={false} />

            <section className="dl-sec">
                <div className="shell">
                    {/* Lead post: Supremehome split panel */}
                    <Link href={`/blog/${lead.slug}/`} className="group grid overflow-hidden rounded-[var(--r-frame)] border border-[var(--border)] transition-colors hover:border-[var(--ink)] lg:grid-cols-2">
                        <span className="block aspect-[16/10] overflow-hidden bg-[var(--surface-muted)] lg:aspect-auto">
                            <img src={`/img/${lead.image}-1600.webp`} alt="" width="1600" height="1000" className="h-full w-full object-cover" />
                        </span>
                        <span className="flex flex-col justify-center p-7 lg:p-12">
                            <span className="dl-card__code">{lead.topic} · {lead.readMinutes} min read</span>
                            <span className="mt-3 block font-display uppercase leading-[1.06] text-[var(--ink)] [font-size:var(--t-h2-minor)] group-hover:text-[var(--accent)]">{lead.title}</span>
                            <span className="mt-4 block leading-[1.6] text-[var(--text-muted)]">{lead.excerpt}</span>
                            <span className="mt-6 text-[0.9rem] text-[var(--text-muted)]"><time dateTime={lead.date}>{formatDate(lead.date)}</time></span>
                            <span className="dl-card__more">Read the guide →</span>
                        </span>
                    </Link>

                    <div className="dl-grid mt-8">
                        {rest.map((p) => (
                            <Link key={p.slug} href={`/blog/${p.slug}/`} className="dl-card">
                                <span className="dl-card__img"><img src={`/img/${p.image}-800.webp`} alt="" width="800" height="500" loading="lazy" /></span>
                                <span className="dl-card__body">
                                    <span className="dl-card__code">{p.topic} · {p.readMinutes} min read</span>
                                    <h2 className="mt-2 text-[1.3rem] font-[700] leading-[1.25]">{p.title}</h2>
                                    <p>{p.excerpt}</p>
                                    <span className="mt-4 text-[0.875rem] text-[var(--text-muted)]"><time dateTime={p.date}>{formatDate(p.date)}</time></span>
                                    <span className="dl-card__more">Read the guide →</span>
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
            <CtaBand />
        </>
    )
}

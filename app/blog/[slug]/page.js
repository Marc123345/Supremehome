import Link from "next/link"
import { notFound } from "next/navigation"
import { meta, graph, breadcrumbSchema, blogPostingSchema } from "@/lib/seo"
import { POSTS, postBySlug, formatDate, LINK_LABELS } from "@/lib/blog"
import PageHero from "@/components/dl/PageHero"
import CtaBand from "@/components/dl/CtaBand"
import CtaButton from "@/components/dl/CtaButton"
import JsonLd from "@/components/dl/JsonLd"
import { site } from "@/lib/site"

export const dynamicParams = false
export function generateStaticParams() { return POSTS.map((p) => ({ slug: p.slug })) }

export async function generateMetadata({ params }) {
    const p = postBySlug((await params).slug)
    const m = meta({ title: `${p.title} | Drylanders`, description: p.description, path: `/blog/${p.slug}/`, image: `/img/${p.image}-1600.webp` })
    return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: p.date } }
}

function Block({ b }) {
    if (b.h) return <h2 className="mb-4 mt-12 font-display uppercase leading-[1.06] text-[var(--ink)] [font-size:var(--t-h2-minor)]">{b.h}</h2>
    if (b.p) return <p className="mb-5 text-[1.0625rem] leading-[1.75] text-[var(--ink)]">{b.p}</p>
    if (b.note) return <p className="dl-flag my-6">{b.note}</p>
    if (b.list) return (
        <ul className="dl-checks mb-6">
            {b.list.map(([t, d]) => <li key={t} className="text-[1.0625rem]"><strong>{t}:</strong> {d}</li>)}
        </ul>
    )
    return null
}

export default async function Post({ params }) {
    const p = postBySlug((await params).slug)
    if (!p) notFound()
    const path = `/blog/${p.slug}/`
    const crumbs = [{ name: "Blog", path: "/blog/" }, { name: p.title, path }]
    const more = POSTS.filter((x) => x.slug !== p.slug).slice(0, 3)
    return (
        <>
            <JsonLd data={graph(breadcrumbSchema(crumbs), blogPostingSchema(p))} />
            <PageHero crumbs={crumbs} eyebrow={`${p.topic} · ${p.readMinutes} min read`} h1={p.title} sub={p.excerpt} image={p.image} cta={false} />

            <article className="dl-sec">
                <div className="shell">
                    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                        <div className="lg:col-span-8">
                            <p className="mb-8 border-b border-[var(--border)] pb-5 text-[0.9rem] text-[var(--text-muted)]">
                                Published <time dateTime={p.date}>{formatDate(p.date)}</time> by {site.name}
                            </p>
                            <div className="max-w-[70ch] [&>h2:first-child]:mt-0">
                                {p.body.map((b, i) => <Block key={i} b={b} />)}
                            </div>
                        </div>

                        <aside className="lg:col-span-4">
                            <div className="space-y-6 lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
                                <div className="rounded-[var(--r-frame)] border border-[var(--border)] p-6">
                                    <p className="dl-eyebrow">Related on this site</p>
                                    <ul className="mt-3">
                                        {p.related.map((href) => (
                                            <li key={href} className="border-b border-[var(--border)] last:border-0">
                                                <Link href={href} className="flex min-h-[48px] items-center font-[650] text-[var(--ink)] hover:text-[var(--accent)]">{LINK_LABELS[href] || href} →</Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="rounded-[var(--r-frame)] bg-[var(--surface-dark)] p-6 text-white">
                                    <p className="font-display text-[1.6rem] uppercase leading-[1.06]">Want this answered for your roof?</p>
                                    <p className="mt-3 text-[0.95rem] leading-[1.6] text-white/75">An on-site audit with a moisture survey and core cuts gives you a written scope instead of a range.</p>
                                    <CtaButton className="dl-btn dl-btn--amber mt-5 w-full" icon={false}>Request a Site Audit</CtaButton>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </article>

            <section className="dl-sec dl-sec--concrete">
                <div className="shell">
                    <p className="dl-eyebrow">Keep reading</p>
                    <h2 className="dl-h2 dl-h2--minor mb-10">More from the blog</h2>
                    <div className="dl-grid">
                        {more.map((x) => (
                            <Link key={x.slug} href={`/blog/${x.slug}/`} className="dl-card">
                                <span className="dl-card__img"><img src={`/img/${x.image}-800.webp`} alt="" width="800" height="500" loading="lazy" /></span>
                                <span className="dl-card__body">
                                    <span className="dl-card__code">{x.topic}</span>
                                    <h3>{x.title}</h3>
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

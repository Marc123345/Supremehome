import Link from "next/link"
import { notFound } from "next/navigation"
import { meta, graph, breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/seo"
import { SYSTEMS, SUBSTRATES, PROTOCOL, bySlug } from "@/lib/content"
import PageHero from "@/components/dl/PageHero"
import SectionTitle from "@/components/dl/SectionTitle"
import { SpecCards, TierCards } from "@/components/dl/Tables"
import { Checks, LinkCards, ProtocolSteps, MoreText } from "@/components/dl/Blocks"
import Faq from "@/components/dl/Faq"
import CtaBand from "@/components/dl/CtaBand"
import JsonLd from "@/components/dl/JsonLd"

export const dynamicParams = false
export function generateStaticParams() { return SYSTEMS.map((s) => ({ slug: s.slug })) }

export async function generateMetadata({ params }) {
    const s = bySlug(SYSTEMS, (await params).slug)
    return meta({ title: s.title, description: s.description, path: `/systems/${s.slug}/`, image: `/img/${s.image}-1600.webp` })
}

export default async function SystemPage({ params }) {
    const s = bySlug(SYSTEMS, (await params).slug)
    if (!s) notFound()
    const path = `/systems/${s.slug}/`
    const crumbs = [{ name: "Systems", path: "/systems/" }, { name: s.name, path }]
    return (
        <>
            <JsonLd data={graph(breadcrumbSchema(crumbs), serviceSchema({ name: s.name, description: s.description, path }), faqSchema(s.faqs, path))} />
            <PageHero crumbs={crumbs} eyebrow={`${s.standard} · Illinois Commercial & Industrial`} h1={s.h1} sub={s.sub} image={s.image} />

            <section className="dl-sec">
                <div className="global-container">
                    <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                        <div className="dl-prose">
                            {s.sections.map((sec) => (
                                <div key={sec.h}>
                                    <h2>{sec.h}</h2>
                                    <MoreText paras={sec.paras} />
                                    {sec.bullets && <Checks items={sec.bullets} />}
                                </div>
                            ))}
                        </div>
                        <aside className="lg:sticky lg:top-28 lg:self-start">
                            <img src={`/img/${s.image}-800.webp`} alt={`${s.name} being applied to a commercial roof`} width="800" height="533" loading="lazy" className="mb-5 block h-auto w-full rounded-[var(--r-frame)]" />
                            <div className="dl-record">
                                <div className="dl-record__head">Compatible substrates</div>
                                <ul className="list-unstyled" style={{ margin: 0 }}>
                                    {s.substrates.map((slug) => {
                                        const sub = bySlug(SUBSTRATES, slug)
                                        return <li key={slug} style={{ borderBottom: "1px solid var(--border)" }}><Link href={`/substrates/${slug}/`} style={{ display: "block", padding: "12px 20px", color: "var(--ink)", fontWeight: 600 }}>{sub.name} →</Link></li>
                                    })}
                                </ul>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            {s.spec && (
                <section className="dl-sec dl-sec--concrete">
                    <div className="global-container">
                        <SectionTitle tagline="Specification" title={s.spec.h} />
                        <SpecCards spec={s.spec} />
                    </div>
                </section>
            )}

            {s.warranty && (
                <section className="dl-sec">
                    <div className="global-container">
                        <SectionTitle tagline="Thickness Specification" title={s.warranty.h}>{s.warranty.intro}</SectionTitle>
                        <TierCards tiers={s.warranty.tiers} />
                    </div>
                </section>
            )}

            <section className="dl-sec dl-sec--slate">
                <div className="global-container">
                    <SectionTitle light tagline="How it is installed" title="The 5-Step Commercial Restoration Protocol" />
                    <ProtocolSteps steps={PROTOCOL} />
                </div>
            </section>

            <section className="dl-sec dl-sec--concrete">
                <div className="global-container">
                    <SectionTitle tagline="Direct Answers" title={`${s.name}: Questions From Facility Managers`} />
                    <Faq items={s.faqs} />
                </div>
            </section>

            <section className="dl-sec">
                <div className="global-container">
                    <SectionTitle tagline="Other systems" title="Compare fluid-applied systems" />
                    <LinkCards items={SYSTEMS.filter((x) => x.slug !== s.slug).map((x) => ({ href: `/systems/${x.slug}/`, code: x.standard, title: x.name, text: x.card, more: "System specification" }))} />
                </div>
            </section>
            <CtaBand />
        </>
    )
}

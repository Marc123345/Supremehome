import { notFound } from "next/navigation"
import { meta, graph, breadcrumbSchema, serviceSchema } from "@/lib/seo"
import { SUBSTRATES, SYSTEMS, LOCATIONS, bySlug } from "@/lib/content"
import PageHero from "@/components/dl/PageHero"
import SectionTitle from "@/components/dl/SectionTitle"
import { Checks, LinkCards } from "@/components/dl/Blocks"
import CtaBand from "@/components/dl/CtaBand"
import JsonLd from "@/components/dl/JsonLd"
import Link from "next/link"

export const dynamicParams = false
export function generateStaticParams() { return SUBSTRATES.map((s) => ({ slug: s.slug })) }

export async function generateMetadata({ params }) {
    const s = bySlug(SUBSTRATES, (await params).slug)
    return meta({ title: s.title, description: s.description, path: `/substrates/${s.slug}/`, image: `/img/${s.image}-1600.webp` })
}

export default async function SubstratePage({ params }) {
    const s = bySlug(SUBSTRATES, (await params).slug)
    if (!s) notFound()
    const path = `/substrates/${s.slug}/`
    const crumbs = [{ name: "Roof Types", path: "/substrates/" }, { name: s.name, path }]
    const locs = LOCATIONS.filter((l) => l.substrateLinks.includes(s.slug))
    return (
        <>
            <JsonLd data={graph(breadcrumbSchema(crumbs), serviceSchema({ name: s.h1, description: s.description, path }))} />
            <PageHero crumbs={crumbs} eyebrow={`Roof type · ${s.short}`} h1={s.h1} sub={s.sub} image={s.image} />

            <section className="dl-sec">
                <div className="global-container">
                    <div className="dl-split">
                        <div>
                            <SectionTitle tagline="What goes wrong" title={s.diagnosticsHeading} />
                            <Checks items={s.diagnostics} />
                        </div>
                        <div>
                            <SectionTitle tagline="How we fix it" title="How the restoration is built" />
                            <Checks items={s.protocol} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="dl-sec dl-sec--concrete">
                <div className="global-container">
                    <SectionTitle tagline="Coating systems" title={`Coating systems for ${s.name.toLowerCase()}`} />
                    <LinkCards items={s.systems.map((slug) => { const x = bySlug(SYSTEMS, slug); return { href: `/systems/${slug}/`, code: x.standard, title: x.name, text: x.card, more: "See the system" } })} />
                </div>
            </section>

            {locs.length > 0 && (
                <section className="dl-sec">
                    <div className="global-container">
                        <SectionTitle tagline="Where we restore this substrate" title="Where we see this roof type in Illinois" />
                        <ul className="dl-checks">
                            {locs.map((l) => <li key={l.slug}><strong><Link href={`/locations/${l.slug}/`} style={{ color: "inherit" }}>{l.name}</Link>:</strong> {l.friction}</li>)}
                        </ul>
                    </div>
                </section>
            )}
            <CtaBand />
        </>
    )
}

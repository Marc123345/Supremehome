import Link from "next/link"
import { notFound } from "next/navigation"
import { meta, graph, breadcrumbSchema } from "@/lib/seo"
import { CASE_STUDIES, SUBSTRATES, SYSTEMS, LOCATIONS, bySlug } from "@/lib/content"
import PageHero from "@/components/dl/PageHero"
import SectionTitle from "@/components/dl/SectionTitle"
import { CaseRecord, Checks } from "@/components/dl/Blocks"
import CtaBand from "@/components/dl/CtaBand"
import JsonLd from "@/components/dl/JsonLd"

export const dynamicParams = false
export function generateStaticParams() { return CASE_STUDIES.map((c) => ({ slug: c.slug })) }

export async function generateMetadata({ params }) {
    const c = bySlug(CASE_STUDIES, (await params).slug)
    return meta({
        title: `${c.title} | Commercial Roof Restoration Case Study`,
        description: `${c.record["Facility Type"]} in ${c.record["Geographic Coordinates"]}: ${c.record["Baseline Substrate"]}, ${c.record["Installed Solution"]}.`,
        path: `/case-studies/${c.slug}/`,
        noindex: true,
    })
}

export default async function CaseStudy({ params }) {
    const c = bySlug(CASE_STUDIES, (await params).slug)
    if (!c) notFound()
    const path = `/case-studies/${c.slug}/`
    const crumbs = [{ name: "Case Studies", path: "/case-studies/" }, { name: c.title, path }]
    const sub = bySlug(SUBSTRATES, c.substrate), sys = bySlug(SYSTEMS, c.system), loc = bySlug(LOCATIONS, c.location)
    return (
        <>
            <JsonLd data={graph(breadcrumbSchema(crumbs))} />
            <PageHero crumbs={crumbs} eyebrow={c.record["Geographic Coordinates"]} h1={c.title} sub={c.record["Installed Solution"]} image={c.image} />
            <section className="dl-sec">
                <div className="global-container">
                    <div className="dl-split">
                        <div>
                            <SectionTitle tagline="Project narrative" title="Facility, findings and solution" />
                            <Checks items={c.narrative} />
                            <ul className="dl-checks" style={{ marginTop: 28 }}>
                                <li><strong>Substrate:</strong> <Link href={`/substrates/${sub.slug}/`}>{sub.name}</Link></li>
                                <li><strong>System:</strong> <Link href={`/systems/${sys.slug}/`}>{sys.name}</Link></li>
                                <li><strong>Market:</strong> <Link href={`/locations/${loc.slug}/`}>{loc.name}</Link></li>
                            </ul>
                        </div>
                        <CaseRecord cs={c} />
                    </div>
                </div>
            </section>
            <CtaBand />
        </>
    )
}

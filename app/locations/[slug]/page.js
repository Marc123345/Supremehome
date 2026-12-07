import Link from "next/link"
import { notFound } from "next/navigation"
import { site } from "@/lib/site"
import { meta, graph, breadcrumbSchema, serviceSchema, abs } from "@/lib/seo"
import { LOCATIONS, SUBSTRATES, CASE_STUDIES, PROTOCOL, bySlug } from "@/lib/content"
import PageHero from "@/components/dl/PageHero"
import SectionTitle from "@/components/dl/SectionTitle"
import { LinkCards, ProtocolSteps } from "@/components/dl/Blocks"
import { CompareTable } from "@/components/dl/Tables"
import CtaBand from "@/components/dl/CtaBand"
import JsonLd from "@/components/dl/JsonLd"

export const dynamicParams = false
export function generateStaticParams() { return LOCATIONS.map((l) => ({ slug: l.slug })) }

export async function generateMetadata({ params }) {
    const l = bySlug(LOCATIONS, (await params).slug)
    return meta({
        title: `Commercial Roof Coating ${l.place}, IL | Fluid-Applied Restoration`,
        description: `Commercial roof coating and fluid-applied restoration in ${l.place}, Illinois for ${l.substrates} roofs. Infrared audits, silicone and urethane systems, 10- to 20-year NDL options.`,
        path: `/locations/${l.slug}/`,
        image: `/img/${l.image}-1600.webp`,
    })
}

export default async function LocationPage({ params }) {
    const l = bySlug(LOCATIONS, (await params).slug)
    if (!l) notFound()
    const path = `/locations/${l.slug}/`
    const crumbs = [{ name: "Locations", path: "/locations/" }, { name: l.name, path }]
    const cs = l.caseStudy && bySlug(CASE_STUDIES, l.caseStudy)
    const svc = { ...serviceSchema({ name: `Commercial Roof Coating in ${l.place}, Illinois`, description: l.profile, path }), areaServed: { "@type": "City", name: `${l.place}, IL` } }
    return (
        <>
            <JsonLd data={graph(breadcrumbSchema(crumbs), svc)} />
            <PageHero crumbs={crumbs} eyebrow={`${l.county} · Illinois`} h1={`Commercial Roof Coating & Fluid-Applied Restoration in ${l.place}, Illinois`}
                sub={`Extend the service life of your ${l.primarySubstrate} roof by up to 20 years without operational interruptions, crane staging, or structural tear-off expenses.`} image={l.image} />

            <section className="dl-sec">
                <div className="global-container">
                    <div className="dl-split">
                        <div>
                            <SectionTitle tagline="Unique Industrial Infrastructure Profile" title={`Restoring ${l.place} commercial roofs`} />
                            <p className="dl-lead">{l.profile}</p>
                        </div>
                        <div className="dl-record">
                            <div className="dl-record__head">[Market Profile]: {l.name}</div>
                            <dl>
                                <dt>Core Industrial Substrates</dt><dd>{l.substrates}</dd>
                                <dt>Site Friction Triggers</dt><dd>{l.friction}</dd>
                                <dt>Regulatory &amp; Environmental Anchors</dt><dd>{l.anchors}</dd>
                                <dt>Dispatch</dt><dd><a href={site.phoneHref}>{site.phoneDisplay}</a></dd>
                            </dl>
                        </div>
                    </div>
                </div>
            </section>

            <section className="dl-sec dl-sec--slate">
                <div className="global-container">
                    <SectionTitle light tagline="Regional Climate & Code Compliance" title={`Climate and code realities in ${l.place}`}>{l.climate}</SectionTitle>
                    <ul className="dl-checks">
                        <li><strong>Energy Code:</strong> Energy cost reduction via cool-roof reflectivity compliant with the Illinois Energy Conservation Code (IECC) and the City of Chicago Cool Roof Ordinance.</li>
                        <li><strong>Landfill Diversion:</strong> Diverting hundreds of tons of hazardous construction materials away from Cook, DuPage, or Will County landfills.</li>
                        <li><strong>Weather Protection:</strong> Protection against extreme localized weather—from heavy snow accumulation along the Rock River Valley in Rockford to thermal expansion shifts across metal plants throughout Peoria.</li>
                    </ul>
                </div>
            </section>

            <section className="dl-sec">
                <div className="global-container">
                    <SectionTitle tagline="Common substrates here" title={`${l.place} roof types we restore`} />
                    <LinkCards items={l.substrateLinks.map((slug) => { const s = bySlug(SUBSTRATES, slug); return { href: `/substrates/${slug}/`, code: s.short, title: s.name, text: s.problem, more: "Substrate diagnostics" } })} />
                </div>
            </section>

            <section className="dl-sec dl-sec--concrete">
                <div className="global-container">
                    <SectionTitle tagline="Restoration vs. tear-off" title={`What restoration saves in ${l.county}`} />
                    <CompareTable />
                    <p style={{ marginTop: 20 }}><Link href="/illinois-commercial-roof-cost-calculator/" className="dl-btn dl-btn--outline">Model your facility in the Cap-Ex calculator</Link></p>
                </div>
            </section>

            <section className="dl-sec dl-sec--slate">
                <div className="global-container">
                    <SectionTitle light tagline="Protocol" title="The 5-Step Commercial Restoration Protocol" />
                    <ProtocolSteps steps={PROTOCOL} />
                </div>
            </section>

            {cs && (
                <section className="dl-sec">
                    <div className="global-container">
                        <SectionTitle tagline="Project record" title={cs.title} />
                        <p className="dl-lead">{cs.narrative[0][1]}</p>
                        <Link href={`/case-studies/${cs.slug}/`} className="dl-btn dl-btn--outline">Read the project record</Link>
                    </div>
                </section>
            )}

            <section className="dl-sec dl-sec--concrete">
                <div className="global-container">
                    <SectionTitle tagline="Other Illinois markets" title="Nearby service areas" />
                    <LinkCards items={LOCATIONS.filter((x) => x.slug !== l.slug).map((x) => ({ href: `/locations/${x.slug}/`, code: x.county, title: x.name, text: x.substrates, more: "Market profile" }))} />
                </div>
            </section>
            <CtaBand />
        </>
    )
}

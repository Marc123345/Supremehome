import Link from "next/link"
import { notFound } from "next/navigation"
import { site } from "@/lib/site"
import { meta, graph, breadcrumbSchema, serviceSchema, abs } from "@/lib/seo"
import { LOCATIONS, SUBSTRATES, PROTOCOL, bySlug } from "@/lib/content"
import { POSTS } from "@/lib/blog"
import PageHero from "@/components/dl/PageHero"
import SectionTitle from "@/components/dl/SectionTitle"
import { LinkCards, ProtocolSteps } from "@/components/dl/Blocks"
import CapexCompare from "@/components/dl/CapexCompare"
import CtaBand from "@/components/dl/CtaBand"
import JsonLd from "@/components/dl/JsonLd"

export const dynamicParams = false
export function generateStaticParams() { return LOCATIONS.map((l) => ({ slug: l.slug })) }

export async function generateMetadata({ params }) {
    const l = bySlug(LOCATIONS, (await params).slug)
    return meta({
        title: `Commercial Roof Coating ${l.place}, IL | Fluid-Applied Restoration`,
        description: `Commercial roof coating and fluid-applied restoration in ${l.place}, Illinois for ${l.substrates} roofs. Infrared audits, silicone and urethane systems, restoration vs. tear-off budgets.`,
        path: `/locations/${l.slug}/`,
        image: `/img/${l.image}-1600.webp`,
    })
}

export default async function LocationPage({ params }) {
    const l = bySlug(LOCATIONS, (await params).slug)
    if (!l) notFound()
    const path = `/locations/${l.slug}/`
    const crumbs = [{ name: "Locations", path: "/locations/" }, { name: l.name, path }]
    const guides = POSTS.filter((p) => p.related.some((r) => l.substrateLinks.some((sl) => r.includes(sl)))).concat(POSTS).filter((p, i, a) => a.indexOf(p) === i).slice(0, 3)
    const svc = { ...serviceSchema({ name: `Commercial Roof Coating in ${l.place}, Illinois`, description: l.profile, path }), areaServed: { "@type": "City", name: `${l.place}, IL` } }
    return (
        <>
            <JsonLd data={graph(breadcrumbSchema(crumbs), svc)} />
            <PageHero crumbs={crumbs} eyebrow={`${l.county} · Illinois`} h1={`Commercial Roof Coating & Fluid-Applied Restoration in ${l.place}, Illinois`}
                sub={`Where your ${l.primarySubstrate} roof qualifies, restoration can extend its service life without a full tear-off, typically while the building stays in use.`} image={l.image} />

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
                                <dt>Phone</dt><dd><a href={site.phoneHref}>{site.phoneDisplay}</a></dd>
                            </dl>
                        </div>
                    </div>
                </div>
            </section>

            <section className="dl-sec dl-sec--slate">
                <div className="global-container">
                    <SectionTitle light tagline="Regional Climate & Code Compliance" title={`Climate and code realities in ${l.place}`}>{l.climate}</SectionTitle>
                    <ul className="dl-checks">
                        <li><strong>Energy:</strong> Reflective coatings can reduce rooftop heat gain. Energy code and cool roof requirements depend on the building and product and are confirmed for each project.</li>
                        <li><strong>Waste:</strong> Leaving the existing roof in place keeps most roofing material out of county landfills.</li>
                        <li><strong>Weather:</strong> Illinois snow loads and freeze-thaw cycles stress seams, flashings and fasteners, so these get reinforced before the field is coated.</li>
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
                    <CapexCompare />
                    <p style={{ marginTop: 20 }}><Link href="/illinois-commercial-roof-cost-calculator/" className="dl-btn dl-btn--outline">Model your facility in the Cap-Ex calculator</Link></p>
                </div>
            </section>

            <section className="dl-sec dl-sec--slate">
                <div className="global-container">
                    <SectionTitle light tagline="Protocol" title="The 5-Step Commercial Restoration Protocol" />
                    <ProtocolSteps steps={PROTOCOL} />
                </div>
            </section>

            <section className="dl-sec">
                <div className="global-container">
                    <SectionTitle tagline="From the blog" title={`Guides for ${l.place} facility managers`} />
                    <LinkCards items={guides.map((g) => ({ href: `/blog/${g.slug}/`, code: g.topic, title: g.title, text: g.excerpt, image: g.image, more: "Read the guide" }))} />
                </div>
            </section>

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

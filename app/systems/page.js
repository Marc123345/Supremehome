import { meta, graph, breadcrumbSchema } from "@/lib/seo"
import { SYSTEMS } from "@/lib/content"
import PageHero from "@/components/dl/PageHero"
import SectionTitle from "@/components/dl/SectionTitle"
import { LinkCards } from "@/components/dl/Blocks"
import CapexCompare from "@/components/dl/CapexCompare"
import CtaBand from "@/components/dl/CtaBand"
import JsonLd from "@/components/dl/JsonLd"

const path = "/systems/"
export const metadata = meta({
    title: "Commercial Roof Coating Systems Illinois | Silicone, Acrylic, Urethane, SPF",
    description: "Compare fluid-applied commercial roof systems for Illinois facilities: ASTM D6694 silicone, ASTM D6083 acrylic, ASTM C957 polyurethane and spray foam, specified after a moisture survey.",
    path,
})

export default function Systems() {
    return (
        <>
            <JsonLd data={graph(breadcrumbSchema([{ name: "Systems", path }]))} />
            <PageHero crumbs={[{ name: "Systems", path }]} eyebrow="Fluid-Applied Restoration Systems" h1="Commercial Roof Coating Systems for Illinois Facilities"
                sub="Every system is specified after an infrared moisture survey and core cuts, matched to the substrate, ponding condition and service life the facility needs." image="spray-silicone" />
            <section className="dl-sec">
                <div className="global-container">
                    <SectionTitle tagline="Choose by chemistry" title="Silicone, acrylic, polyurethane and spray foam" />
                    <LinkCards items={SYSTEMS.map((s) => ({ href: `/systems/${s.slug}/`, code: s.standard, title: s.name, text: s.card, image: s.image, more: "System specification" }))} />
                </div>
            </section>
            <section className="dl-sec dl-sec--concrete">
                <div className="global-container">
                    <SectionTitle tagline="Restoration vs. replacement" title="Protect Facility Capital: Fluid-Applied Restoration vs. Complete Membrane Replacement" />
                    <CapexCompare />
                </div>
            </section>
            <CtaBand />
        </>
    )
}

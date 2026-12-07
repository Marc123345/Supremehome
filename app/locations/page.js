import Link from "next/link"
import Selector from "@/components/dl/Selector"
import { meta, graph, breadcrumbSchema } from "@/lib/seo"
import { LOCATIONS } from "@/lib/content"
import PageHero from "@/components/dl/PageHero"
import SectionTitle from "@/components/dl/SectionTitle"
import CtaBand from "@/components/dl/CtaBand"
import JsonLd from "@/components/dl/JsonLd"

const path = "/locations/"
export const metadata = meta({
    title: "Illinois Commercial Roof Coating Service Areas | Chicago, Joliet, Rockford, Peoria",
    description: "Commercial roof restoration across Illinois: Chicago, Elk Grove Village & O'Hare, Aurora/Naperville I-88, Joliet I-80/I-55, Rockford and Peoria.",
    path,
})

export default function Locations() {
    return (
        <>
            <JsonLd data={graph(breadcrumbSchema([{ name: "Locations", path }]))} />
            <PageHero crumbs={[{ name: "Locations", path }]} eyebrow="Statewide Illinois" h1="Illinois Commercial Roof Coating Service Areas"
                sub="Greater Chicagoland, the I-80/I-55 logistics corridors, the I-88 technology corridor, Rockford, Peoria and Central Illinois." image="chicago-skyline" />
            <section className="dl-sec">
                <div className="global-container">
                    <SectionTitle tagline="Choose a market" title="Roof types, site challenges and local rules by market" />
                    <Selector label="Illinois markets" items={LOCATIONS.map((l) => ({
                        id: l.slug, label: l.name, sub: l.county,
                        body: (
                            <div className="dl-sel__body">
                                <div className="dl-sel__img"><img src={`/img/${l.image}-800.webp`} alt="" width="800" height="533" loading="lazy" /></div>
                                <dl className="dl-sel__facts">
                                    <div><dt>Common roof types</dt><dd>{l.substrates}</dd></div>
                                    <div><dt>Climate &amp; site challenges</dt><dd>{l.friction}</dd></div>
                                    <div><dt>Local regulatory &amp; environmental notes</dt><dd>{l.anchors}</dd></div>
                                </dl>
                                <Link href={`/locations/${l.slug}/`} className="dl-btn dl-btn--dark">{l.name} market profile →</Link>
                            </div>
                        ),
                    }))} />
                </div>
            </section>
            <CtaBand />
        </>
    )
}

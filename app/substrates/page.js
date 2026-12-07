import { meta, graph, breadcrumbSchema } from "@/lib/seo"
import { SUBSTRATES } from "@/lib/content"
import PageHero from "@/components/dl/PageHero"
import SectionTitle from "@/components/dl/SectionTitle"
import CtaBand from "@/components/dl/CtaBand"
import JsonLd from "@/components/dl/JsonLd"
import Link from "next/link"
import Selector from "@/components/dl/Selector"

const path = "/substrates/"
export const metadata = meta({
    title: "Commercial Roof Substrates We Restore in Illinois | EPDM, TPO, Metal, BUR",
    description: "Substrate-specific restoration for Illinois commercial roofs: aged EPDM, standing-seam and R-panel metal, weathered TPO/PVC, modified bitumen and BUR, and concrete decks.",
    path,
})

export default function Substrates() {
    return (
        <>
            <JsonLd data={graph(breadcrumbSchema([{ name: "Roof Types", path }]))} />
            <PageHero crumbs={[{ name: "Roof Types", path }]} eyebrow="Roof types we restore" h1="Commercial Roof Types We Restore in Illinois"
                sub="Every roof type fails in its own way. Pick yours to see what usually goes wrong and how we fix it." image="tpo-crew" />
            <section className="dl-sec">
                <div className="global-container">
                    <SectionTitle tagline="Start with your roof" title="Pick your roof type" />
                    <Selector label="Roof substrates" items={SUBSTRATES.map((s) => ({
                        id: s.slug, label: s.name, sub: s.short,
                        body: (
                            <div className="dl-sel__body">
                                <div className="dl-sel__img"><img src={`/img/${s.image}-800.webp`} alt="" width="800" height="533" loading="lazy" /></div>
                                <div className="dl-sel__pair">
                                    <div className="dl-sel__block is-problem"><span className="dl-sel__k">What goes wrong</span><p>{s.problem}</p></div>
                                    <div className="dl-sel__block is-fix"><span className="dl-sel__k">How we fix it</span><p>{s.solution}</p></div>
                                </div>
                                <Link href={`/substrates/${s.slug}/`} className="dl-btn dl-btn--dark">More about {s.name.toLowerCase()} roofs →</Link>
                            </div>
                        ),
                    }))} />
                </div>
            </section>
            <CtaBand />
        </>
    )
}

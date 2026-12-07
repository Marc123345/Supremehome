import { meta, graph, breadcrumbSchema } from "@/lib/seo"
import { SUBSTRATES } from "@/lib/content"
import PageHero from "@/components/dl/PageHero"
import SectionTitle from "@/components/dl/SectionTitle"
import CtaBand from "@/components/dl/CtaBand"
import JsonLd from "@/components/dl/JsonLd"
import Link from "next/link"

const path = "/substrates/"
export const metadata = meta({
    title: "Commercial Roof Substrates We Restore in Illinois | EPDM, TPO, Metal, BUR",
    description: "Substrate-specific restoration for Illinois commercial roofs: aged EPDM, standing-seam and R-panel metal, weathered TPO/PVC, modified bitumen and BUR, and concrete decks.",
    path,
})

export default function Substrates() {
    return (
        <>
            <JsonLd data={graph(breadcrumbSchema([{ name: "Substrates", path }]))} />
            <PageHero crumbs={[{ name: "Substrates", path }]} eyebrow="Substrate & Coating System Selector Grid" h1="Tailored Formulations for Every Commercial Deck"
                sub="Each Illinois roof type fails in its own way. The restoration protocol starts from the substrate: its failure mechanisms, its adhesion chemistry and the system that bonds to it." image="tpo-crew" />
            <section className="dl-sec">
                <div className="global-container">
                    <SectionTitle tagline="Diagnose by substrate" title="Primary problem and engineered solution, by deck type" />
                    <div className="dl-table-wrap">
                        <table className="dl-table">
                            <caption className="sr-only">Substrate problems and engineered solutions</caption>
                            <thead><tr><th scope="col">Substrate</th><th scope="col">Primary Problem</th><th scope="col">Engineered Solution</th></tr></thead>
                            <tbody>
                                {SUBSTRATES.map((s) => (
                                    <tr key={s.slug}>
                                        <th scope="row"><Link href={`/substrates/${s.slug}/`} style={{ color: "var(--dl-slate)" }}>{s.name} →</Link></th>
                                        <td>{s.problem}</td>
                                        <td className="is-good">{s.solution}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
            <CtaBand />
        </>
    )
}

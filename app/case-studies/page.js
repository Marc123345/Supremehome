import { meta, graph, breadcrumbSchema } from "@/lib/seo"
import { CASE_STUDIES } from "@/lib/content"
import PageHero from "@/components/dl/PageHero"
import SectionTitle from "@/components/dl/SectionTitle"
import { LinkCards } from "@/components/dl/Blocks"
import CtaBand from "@/components/dl/CtaBand"
import JsonLd from "@/components/dl/JsonLd"

const path = "/case-studies/"
// Illustrative records: kept out of the index until real Drylanders projects replace them.
export const metadata = meta({
    title: "Illinois Commercial Roof Restoration Case Studies | Drylanders",
    description: "Project records for commercial roof restoration in Elk Grove Village, Joliet, Rockford and Chicago: substrate, diagnostics, installed system, DFT and warranty.",
    path,
    noindex: true,
})

export default function CaseStudies() {
    return (
        <>
            <JsonLd data={graph(breadcrumbSchema([{ name: "Case Studies", path }]))} />
            <PageHero crumbs={[{ name: "Case Studies", path }]} eyebrow="Illinois Regional Proof & Featured Project Log" h1="Commercial Roof Restoration Project Records"
                sub="Each record documents the facility, baseline substrate, diagnostic protocol, failure points, installed system, dry film thickness and warranty." image="spray-silicone" />
            <section className="dl-sec">
                <div className="global-container">
                    <p className="dl-flag" role="note">These are illustrative example records showing how Drylanders documents projects. They will be replaced with completed Drylanders jobs before launch.</p>
                    <SectionTitle tagline="Project log" title="Illinois facilities by corridor" />
                    <LinkCards items={CASE_STUDIES.map((c) => ({ href: `/case-studies/${c.slug}/`, code: c.city, title: c.title, text: `${c.record["Baseline Substrate"]}. ${c.record["Installed Solution"]}.`, image: c.image, more: "Project record" }))} />
                </div>
            </section>
            <CtaBand />
        </>
    )
}

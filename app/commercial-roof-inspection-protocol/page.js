import { meta, graph, breadcrumbSchema, faqSchema } from "@/lib/seo"
import { PROTOCOL } from "@/lib/content"
import PageHero from "@/components/dl/PageHero"
import SectionTitle from "@/components/dl/SectionTitle"
import { Checks, ProtocolSteps } from "@/components/dl/Blocks"
import Faq from "@/components/dl/Faq"
import CtaBand from "@/components/dl/CtaBand"
import JsonLd from "@/components/dl/JsonLd"

const path = "/commercial-roof-inspection-protocol/"
const FAQS = [
    { q: "How long does a commercial roof audit take?", a: "Most single-building audits are completed on site in one day. Very large logistics roofs are scanned in sections. The written report with moisture maps, core results and a restoration vs. replacement recommendation follows the site visit." },
    { q: "Why is an infrared moisture survey needed before coating?", a: "Coating over wet insulation traps the water, which keeps degrading the insulation and deck and can void a manufacturer warranty. The infrared survey and core cuts locate wet areas so they can be removed and replaced with dry board before coating." },
    { q: "How much wet insulation makes a roof a tear-off candidate?", a: "As a general guide, roofs where wet insulation exceeds roughly 20% to 25% of the assembly are usually better candidates for replacement than restoration. The core cuts confirm the actual figure for your roof." },
    { q: "Do you inspect roofs in winter?", a: "Visual, core cut and handheld moisture inspections can be done year-round when the roof is clear of snow. Aerial infrared scans need specific conditions: a dry roof surface and a clear evening after a sunny day." },
]

export const metadata = meta({
    title: "Commercial Roof Inspection Protocol Illinois | Infrared Moisture Survey",
    description: "Drylanders commercial roof audit protocol for Illinois facilities: FLIR infrared moisture survey, ASTM core cut sampling, substrate diagnosis and restoration feasibility report.",
    path,
})

export default function InspectionProtocol() {
    return (
        <>
            <JsonLd data={graph(breadcrumbSchema([{ name: "Commercial Roof Inspection Protocol", path }]), faqSchema(FAQS, path))} />
            <PageHero crumbs={[{ name: "Commercial Roof Inspection Protocol", path }]} eyebrow="Path B · Long-Term Asset Restoration Assessment" h1="Commercial Roof Inspection & Restoration Feasibility Protocol"
                sub="A documented audit that tells facility directors whether a roof can be restored, what it will take, and how restoration compares with tear-off over a 10- to 20-year horizon." image="inspector-roof" />
            <section className="dl-sec">
                <div className="global-container">
                    <div className="dl-split">
                        <div>
                            <SectionTitle tagline="What the audit covers" title="Diagnostics before specification" />
                            <Checks items={[
                                ["Roof History & Drawings", "Building age, roof installation date, prior repairs, warranty documents and drawings are reviewed so findings can be compared with the original roof assembly."],
                                ["Infrared Moisture Survey", "FLIR aerial or handheld thermal imaging maps wet insulation across the roof, with each anomaly marked for core verification."],
                                ["ASTM Core Cut Sampling", "Physical cores confirm the roof assembly, number of layers, insulation type and moisture content, and are patched watertight the same day."],
                                ["Substrate Condition Survey", "Seams, flashings, fasteners, drains, curbs and parapets are inspected and photographed; adhesion test patches are scheduled where coating is likely."],
                                ["Ponding Water Mapping", "Low areas and structural deflections that hold water beyond 48 hours are recorded, since they drive system selection and price."],
                            ]} />
                        </div>
                        <div>
                            <SectionTitle tagline="What you receive" title="The written feasibility report" />
                            <Checks items={[
                                ["Moisture Map", "Roof plan showing wet areas, core locations and square footage of insulation to be replaced."],
                                ["Restoration Feasibility", "A clear recommendation: restore, repair and monitor, or replace, with the reasons for that call."],
                                ["System Specification", "Recommended coating system, primers, reinforcement details and dry-mil thickness for the target warranty term."],
                                ["Budget Model", "Restoration vs. tear-off cost ranges with Section 179 / Treas. Reg. § 1.263(a)-3 notes for your CPA."],
                                ["Photo Log", "Dated photographs of every deficiency for asset management records."],
                            ]} />
                        </div>
                    </div>
                </div>
            </section>
            <section className="dl-sec dl-sec--slate">
                <div className="global-container">
                    <SectionTitle light tagline="After the audit" title="The 5-Step Commercial Restoration Protocol" />
                    <ProtocolSteps steps={PROTOCOL} />
                </div>
            </section>
            <section className="dl-sec dl-sec--concrete">
                <div className="global-container">
                    <SectionTitle tagline="Direct Answers" title="Commercial Roof Audit Questions" />
                    <Faq items={FAQS} />
                </div>
            </section>
            <CtaBand />
        </>
    )
}

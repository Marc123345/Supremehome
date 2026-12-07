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
    { q: "How long does a commercial roof audit take?", a: "Many single-building audits can be completed on site in one day. Very large logistics roofs are scanned in sections. The written report with moisture maps, core results and a restoration vs. replacement recommendation follows the site visit." },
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
            <PageHero crumbs={[{ name: "Commercial Roof Inspection Protocol", path }]} eyebrow="Roof assessment" h1="Commercial Roof Inspection: Can Your Roof Be Restored?"
                sub="A documented inspection that tells you whether your roof can be restored, what it will take, and how restoring compares with replacing over 10 to 20 years." image="inspector-roof" />
            <section className="dl-sec">
                <div className="global-container">
                    <div className="dl-split">
                        <div>
                            <SectionTitle tagline="What we check" title="We diagnose before we prescribe" />
                            <Checks items={[
                                ["Roof history and drawings", "We review the building's age, when the roof went on, earlier repairs, warranties and drawings, so we can compare what we find with the original roof."],
                                ["Infrared moisture survey", "Thermal cameras, handheld or by drone, map wet insulation across the roof. Every suspect area is marked for a core sample."],
                                ["Core samples", "Small core samples confirm what the roof is made of, how many layers it has and whether the insulation is wet. We patch every core the same day."],
                                ["Seams, flashings and details", "We inspect and photograph seams, flashings, fasteners, drains, curbs and walls, and schedule adhesion test patches where a coating is likely."],
                                ["Where water pools", "We record the low spots that hold water for more than 48 hours, because they affect which system we recommend and what it costs."],
                            ]} />
                        </div>
                        <div>
                            <SectionTitle tagline="What you get" title="A written report you can act on" />
                            <Checks items={[
                                ["Moisture map", "A roof plan showing wet areas, core locations and how much insulation needs replacing."],
                                ["A clear recommendation", "Restore, repair and monitor, or replace, with the reasons for that call."],
                                ["The right system and thickness", "The coating system, primers, reinforcement and thickness we recommend for the service life you need."],
                                ["Cost comparison", "Cost ranges for restoring vs. replacing, with tax notes for your CPA (Section 179 and Treas. Reg. § 1.263(a)-3)."],
                                ["Photo log", "Dated photos of every problem we found, for your building records."],
                            ]} />
                        </div>
                    </div>
                </div>
            </section>
            <section className="dl-sec dl-sec--slate">
                <div className="global-container">
                    <SectionTitle light tagline="After the audit" title="Five steps from inspection to handover" />
                    <ProtocolSteps steps={PROTOCOL} />
                </div>
            </section>
            <section className="dl-sec dl-sec--concrete">
                <div className="global-container">
                    <SectionTitle tagline="Common questions" title="Roof audit questions" />
                    <Faq items={FAQS} />
                </div>
            </section>
            <CtaBand />
        </>
    )
}

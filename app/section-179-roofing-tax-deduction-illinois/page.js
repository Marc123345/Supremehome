import { meta, graph, breadcrumbSchema, faqSchema } from "@/lib/seo"
import { CPA_DISCLAIMER } from "@/lib/content"
import PageHero from "@/components/dl/PageHero"
import SectionTitle from "@/components/dl/SectionTitle"
import { Checks } from "@/components/dl/Blocks"
import Faq from "@/components/dl/Faq"
import CtaBand from "@/components/dl/CtaBand"
import JsonLd from "@/components/dl/JsonLd"

const path = "/section-179-roofing-tax-deduction-illinois/"
const FAQS = [
    { q: "Is a commercial roof coating a repair or a capital improvement?", a: "Under the IRS Tangible Property Regulations (Treas. Reg. § 1.263(a)-3), work is capitalized if it is a betterment, a restoration or an adaptation of the building structure. Roof coatings that maintain an existing roof are frequently treated as repairs and deducted in the year incurred, but the classification depends on the facts of each project. Your CPA makes the final determination." },
    { q: "Can a new commercial roof be deducted under Section 179?", a: "Since the Tax Cuts and Jobs Act, roofs on nonresidential real property are among the improvements that can qualify for Section 179 expensing, subject to the annual dollar limit, the investment phase-out threshold and the taxpayer's business income. The limits are set by law and change, so confirm current figures with your CPA." },
    { q: "What paperwork helps my CPA classify the project?", a: "The audit report, moisture map, scope of work, itemized invoice and manufacturer warranty documents describe exactly what was done to the roof. That documentation is what an accountant needs to apply the repair vs. improvement tests." },
]

export const metadata = meta({
    title: "Section 179 Roofing Tax Deduction Illinois | Roof Coating vs. Replacement",
    description: "How Illinois facility owners can approach the tax treatment of roof coating vs. replacement: Treas. Reg. § 1.263(a)-3 repair rules, IRC Section 179 and 39-year MACRS. Consult your CPA.",
    path,
})

export default function Section179() {
    return (
        <>
            <JsonLd data={graph(breadcrumbSchema([{ name: "Section 179 Roofing Tax Deduction", path }]), faqSchema(FAQS, path))} />
            <PageHero crumbs={[{ name: "Section 179 Roofing Tax Deduction", path }]} eyebrow="Federal Tax Frameworks · Treas. Reg. § 1.263(a)-3 · IRC Section 179" h1="Section 179 & Repair Expensing for Illinois Commercial Roofs"
                sub="Why a fluid-applied restoration is frequently treated differently from a full replacement for federal tax purposes, and what to bring to your CPA." image="analytics" />
            <section className="dl-sec">
                <div className="global-container">
                    <p className="dl-footnote" style={{ marginTop: 0, marginBottom: 36 }}>{CPA_DISCLAIMER}</p>
                    <div className="dl-split">
                        <div>
                            <SectionTitle tagline="Restoration" title="Repair and maintenance treatment" />
                            <Checks items={[
                                ["Tangible Property Regulations", "Treas. Reg. § 1.263(a)-3 requires capitalization only when work betters, restores or adapts the building structure. Maintaining an existing roof membrane is frequently treated as a deductible repair."],
                                ["Year 1 Deduction", "When the work qualifies as a repair, the full project cost can be deducted in the year it is incurred rather than depreciated."],
                                ["Facts Matter", "The scope of work, the share of the roof affected and the condition of the roof before the project all affect the classification."],
                            ]} />
                        </div>
                        <div>
                            <SectionTitle tagline="Replacement" title="Capital improvement treatment" />
                            <Checks items={[
                                ["39-Year MACRS", "A full replacement is generally a capital improvement to nonresidential real property, depreciated straight-line over 39 years."],
                                ["IRC Section 179", "Roofs on nonresidential buildings can qualify as Section 179 property, allowing accelerated expensing up to the annual dollar limit and subject to phase-out and business income limits."],
                                ["Bonus Depreciation", "Other accelerated methods may apply depending on the tax year and property classification. Your CPA will compare options."],
                            ]} />
                        </div>
                    </div>
                </div>
            </section>
            <section className="dl-sec dl-sec--concrete">
                <div className="global-container">
                    <SectionTitle tagline="Direct Answers" title="Roof Coating Tax Questions" />
                    <Faq items={FAQS} />
                </div>
            </section>
            <CtaBand title="Get the documentation your CPA needs." text="Every Drylanders audit includes a written scope, moisture map and itemized budget model for tax classification." />
        </>
    )
}

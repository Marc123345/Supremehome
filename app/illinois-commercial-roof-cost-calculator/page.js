import { meta, graph, breadcrumbSchema, abs } from "@/lib/seo"
import { CPA_DISCLAIMER } from "@/lib/content"
import PageHero from "@/components/dl/PageHero"
import SectionTitle from "@/components/dl/SectionTitle"
import Calculator from "@/components/dl/Calculator"
import { Checks } from "@/components/dl/Blocks"
import CtaBand from "@/components/dl/CtaBand"
import JsonLd from "@/components/dl/JsonLd"

const path = "/illinois-commercial-roof-cost-calculator/"
export const metadata = meta({
    title: "Illinois Commercial Roof Cost Calculator | Restoration vs. Tear-Off",
    description: "Model commercial roof restoration vs. tear-off cost in Illinois by square footage, substrate, ponding, coating specification and county. Includes capital avoidance and landfill diversion.",
    path,
})

export default function CalculatorPage() {
    const app = {
        "@type": "WebApplication",
        "@id": abs(path + "#calculator"),
        name: "Illinois Commercial Roof Cost Estimator",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        url: abs(path),
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    }
    return (
        <>
            <JsonLd data={graph(breadcrumbSchema([{ name: "Cost Calculator", path }]), app)} />
            <PageHero crumbs={[{ name: "Cost Calculator", path }]} eyebrow="Cost estimator" h1="Illinois Roof Restoration vs. Tear-Off Cost Calculator"
                sub="A rough estimate of restoring vs. replacing your roof, based on typical Illinois prices. It is a planning tool, not a quote." image="chicago-skyline" cta={false} />
            <section className="dl-sec">
                <div className="global-container">
                    <Calculator />
                    <p className="dl-footnote">Example: a 25,000 sq. ft. EPDM roof with a 15-year coating comes out at roughly $85,000 – $105,000 for restoration against $235,000 – $290,000 for tear-off and new single-ply, with about 35 tons of construction waste kept out of landfill. Estimates are for early planning only.</p>
                </div>
            </section>
            <section className="dl-sec dl-sec--concrete">
                <div className="global-container">
                    <SectionTitle tagline="Tax notes" title="How each option may be treated for taxes" />
                    <Checks items={[
                        ["Restoration: possibly a repair", "A coating that maintains your existing roof may count as a repair under Treas. Reg. § 1.263(a)-3, which can let you deduct the cost in the year you pay for it."],
                        ["Replacement: usually a capital improvement", "A full tear-off and replacement is generally depreciated over 39 years under MACRS, although Section 179 may allow faster expensing within its limits."],
                        ["Check with your CPA", "These figures are for early planning only. Tax treatment depends on your business entity, the building's tax basis and Section 179 limits. Confirm it with your CPA or tax adviser."],
                    ]} />
                    <p className="dl-footnote">{CPA_DISCLAIMER}</p>
                </div>
            </section>
            <CtaBand title="Turn this estimate into a real price." text="An on-site audit with an infrared moisture scan and core samples replaces the estimate with a written proposal." />
        </>
    )
}

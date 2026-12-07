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
    description: "Model commercial roof restoration vs. tear-off cost in Illinois by square footage, substrate, ponding, NDL warranty term and county. Includes capital avoidance and landfill diversion.",
    path,
})

export default function CalculatorPage() {
    const app = {
        "@type": "WebApplication",
        "@id": abs(path + "#calculator"),
        name: "Illinois Commercial Roof Cost & Tax Estimator",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        url: abs(path),
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    }
    return (
        <>
            <JsonLd data={graph(breadcrumbSchema([{ name: "Cost Calculator", path }]), app)} />
            <PageHero crumbs={[{ name: "Cost Calculator", path }]} eyebrow="Interactive Illinois Commercial Roof Cost & Tax Estimator" h1="Illinois Commercial Roof Restoration vs. Tear-Off Calculator"
                sub="Estimate restoration investment, tear-off cost, capital avoidance and landfill diversion for your facility in under a minute." image="analytics" cta={false} />
            <section className="dl-sec">
                <div className="global-container">
                    <Calculator />
                    <p className="dl-footnote">Example: a 25,000 sq. ft. EPDM roof under a 15-Year NDL specification typically models at $85,000 – $105,000 for restoration against $235,000 – $290,000 for tear-off and new single-ply, with about 35 tons of C&amp;D waste diverted. Values provided are for preliminary structural modeling purposes.</p>
                </div>
            </section>
            <section className="dl-sec dl-sec--concrete">
                <div className="global-container">
                    <SectionTitle tagline="Section 179 & Expensing Guidance" title="Commercial Tax Accounting Breakdown" />
                    <Checks items={[
                        ["Year 1 Tax Treatment", "Fluid-applied roof restorations are commonly classified as building repairs and maintenance under Treas. Reg. § 1.263(a)-3, frequently allowing facility owners to expense 100% of the project cost in the year completed."],
                        ["Comparison to 39-Year Depreciation", "Full tear-off replacements represent capital asset additions, commonly requiring a 39-year MACRS straight-line depreciation schedule, tying up capital deductions for decades."],
                        ["Statutory Disclaimer", "Values provided are for preliminary structural modeling purposes. Tax laws vary by corporate entity, previous building basis, and qualified Section 179 thresholds. Facility executives must verify capital treatment with their CPA or tax counsel."],
                    ]} />
                    <p className="dl-footnote">{CPA_DISCLAIMER}</p>
                </div>
            </section>
            <CtaBand title="Turn the model into a site-verified number." text="An on-site audit with infrared moisture scanning and core cuts replaces the estimate with a written proposal." />
        </>
    )
}

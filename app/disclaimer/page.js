import Link from "next/link"
import { site } from "@/lib/site"
import { meta } from "@/lib/seo"
import LegalPage from "@/components/dl/LegalPage"

const path = "/disclaimer/"
export const metadata = meta({ title: `Disclaimer | ${site.name}`, description: `Disclaimers covering cost estimates, tax information, product data and other content on the ${site.name} website.`, path, noindex: true })

export default function Disclaimer() {
    return (
        <LegalPage title="Disclaimer" path={path}
            intro="Please read this disclaimer before relying on anything on this website."
            sections={[
                { h: "General information", p: "Everything on this website, including articles, guides, FAQs, comparisons and calculator results, is general information for planning purposes. Every roof is different. Nothing here is a recommendation for your specific building until it has been inspected." },
                { h: "Costs, savings and estimates", p: ["Cost ranges, savings percentages (such as “typically 50–75% less than a full replacement”), service-life ranges and waste figures are approximations based on typical Illinois conditions and published industry ranges. They are not quotes and are not guaranteed.", "Your actual cost depends on roof size, condition, substrate, moisture found, access, the specified system and other factors confirmed during an on-site assessment. Not every roof qualifies for restoration."] },
                { h: "Cost calculator", p: "The calculator produces rough planning estimates from the inputs you choose. It does not inspect your roof and its results are not an offer, quote or guarantee of cost, savings or eligibility." },
                { h: "Tax information", p: "References to IRS regulations, Treas. Reg. § 1.263(a)-3, Section 179, MACRS depreciation and repair expensing are general background only and not tax advice. Tax treatment depends on your specific facts and the law in effect at the time. Consult your CPA or tax attorney before making decisions." },
                { h: "Product and performance information", p: "Descriptions of coating properties, standards and performance describe typical products in each category. Results vary by manufacturer, product, thickness, application conditions, maintenance and the condition of the roof underneath. The manufacturer’s published data sheet and any written warranty for the specific product govern." },
                { h: "Codes and permits", p: "Building code, energy code, cool-roof and permit requirements vary by location and building and change over time. Compliance for any project is confirmed with the local authority having jurisdiction." },
                { h: "Not professional advice", p: "Content on this website is not engineering, structural, legal, tax or financial advice. Consult a qualified professional for advice about your building or business." },
                { h: "Photographs", p: `Photos on the Our Work page and labelled project photos show ${site.name} jobs. Other images on this website are illustrative stock photography and may not show ${site.name} projects, employees or equipment.` },
                { h: "Rooftop safety", p: "Roofs are hazardous. Do not access a roof to check for any condition described on this website without proper training, fall protection and authorization." },
                { h: "Third parties", p: "Mentions of manufacturers, standards bodies, places or businesses are for identification only and do not imply endorsement, affiliation or certification." },
                { h: "Accuracy", p: <>We try to keep content accurate and current but make no guarantee that it is complete or up to date. See our <Link className="text-[var(--accent)] underline" href="/terms/">Terms of Use</Link>.</> },
            ]}
        />
    )
}

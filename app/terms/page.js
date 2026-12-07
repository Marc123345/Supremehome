import Link from "next/link"
import { site } from "@/lib/site"
import { meta } from "@/lib/seo"
import LegalPage, { Mail } from "@/components/dl/LegalPage"

const path = "/terms/"
export const metadata = meta({ title: `Terms of Use | ${site.name}`, description: `Terms governing use of the ${site.name} website.`, path, noindex: true })

const a = "text-[var(--accent)] underline"

export default function Terms() {
    return (
        <LegalPage title="Terms of Use" path={path}
            intro={<>These terms govern your use of this website, operated by {site.name}. By using the website you agree to them. If you do not agree, please do not use the website.</>}
            sections={[
                { h: "Information only", p: <>Content on this website is general information. It is not a quote, offer, contract, warranty or guarantee, and it is not engineering, legal, tax or financial advice. Please read our <Link className={a} href="/disclaimer/">Disclaimer</Link>.</> },
                { h: "No contract until signed", p: "Submitting a form, calling or receiving an estimate does not create a contract. Any roofing work is governed only by a written proposal or agreement signed by both parties, and its terms control over anything on this website." },
                { h: "Acceptable use", p: "You agree not to misuse this website, including by submitting false information, attempting to disrupt or gain unauthorized access to it, scraping it in bulk, or using it for any unlawful purpose." },
                { h: "Intellectual property", p: `Text, graphics, layout and other content on this website belong to ${site.name} or its licensors and may not be copied or republished without permission. Third-party names, standards (such as ASTM designations) and trademarks belong to their owners and are referenced for identification only; no endorsement or affiliation is implied.` },
                { h: "Links to other websites", p: "Links to third-party websites are provided for convenience. We do not control and are not responsible for their content, policies or availability." },
                { h: "No warranties", p: "The website is provided “as is” and “as available”. To the extent permitted by law, we make no warranties of any kind about the website or its content, including accuracy, completeness or fitness for a particular purpose." },
                { h: "Limitation of liability", p: `To the extent permitted by law, ${site.name} is not liable for any direct, indirect, incidental or consequential loss arising from use of, or reliance on, this website or its content.` },
                { h: "Governing law", p: "These terms are governed by the laws of the State of Illinois. Any dispute relating to this website will be heard in the state or federal courts located in Cook County, Illinois." },
                { h: "Changes", p: "We may update these terms at any time. Continued use of the website after a change means you accept the updated terms." },
                { h: "Contact", p: <>Questions about these terms: <Mail />.</> },
            ]}
        />
    )
}

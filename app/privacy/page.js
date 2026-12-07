import Link from "next/link"
import { site } from "@/lib/site"
import { meta } from "@/lib/seo"
import LegalPage, { Mail, Tel } from "@/components/dl/LegalPage"

const path = "/privacy/"
export const metadata = meta({ title: `Privacy Policy | ${site.name}`, description: `How ${site.name} collects, uses and protects information submitted through this website.`, path, noindex: true })

export default function Privacy() {
    return (
        <LegalPage title="Privacy Policy" path={path}
            intro={<>This policy explains what information {site.name} (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) collects through this website, how we use it and the choices you have. By using this website you agree to this policy.</>}
            sections={[
                { h: "Information you give us", p: "When you submit the site audit request form, we collect the details you enter:", list: ["Name, work email address and phone number", "Facility city and ZIP code", "Approximate roof size and roof type", "The page of the website you submitted from"] },
                { h: "Information we do not collect", p: ["This website does not use analytics tools, advertising pixels or tracking cookies, and we do not build profiles of visitors.", <>The cost calculator runs entirely in your browser. The figures you enter in it are not sent to us or stored. See our <Link className="text-[var(--accent)] underline" href="/cookies/">Cookie Policy</Link>.</>] },
                { h: "How we use your information", list: ["To respond to your request and arrange a site visit or estimate", "To communicate with you about your project by phone or email", "To keep reasonable business records", "To comply with legal obligations"] },
                { h: "How we share it", p: ["We do not sell or rent your personal information, and we do not share it for third parties' marketing.", "We share it only with service providers that help us run this website and handle requests on our behalf, under their own privacy and security terms:"], list: ["Jotform Inc., which provides the audit request form embedded on this website and receives and stores submissions", "Our website hosting provider, which receives standard technical data such as IP address and browser type when pages are requested", "Professional advisers, or authorities where required by law"] },
                { h: "Third-party links", p: "Links to other websites, such as Google Maps, take you to services governed by their own privacy policies. We are not responsible for their practices." },
                { h: "Retention and security", p: "We keep inquiry information only as long as needed to respond and to keep reasonable business records, then delete it. We use reasonable safeguards, but no website or internet transmission is completely secure." },
                { h: "Your choices", p: <>You can ask us to access, correct or delete the information you submitted, or to stop contacting you, by emailing <Mail /> or calling <Tel />.</> },
                { h: "Children", p: "This website is intended for businesses and is not directed to children under 13. We do not knowingly collect information from children." },
                { h: "Changes to this policy", p: "We may update this policy. The date at the top of this page shows when it last changed." },
            ]}
        />
    )
}

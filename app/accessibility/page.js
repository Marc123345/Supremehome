import { site } from "@/lib/site"
import { meta } from "@/lib/seo"
import LegalPage, { Mail, Tel } from "@/components/dl/LegalPage"

const path = "/accessibility/"
export const metadata = meta({ title: `Accessibility Statement | ${site.name}`, description: `${site.name}'s commitment to an accessible website.`, path, noindex: true })

export default function Accessibility() {
    return (
        <LegalPage title="Accessibility Statement" path={path}
            intro={`${site.name} wants this website to be usable by everyone, including people who use assistive technology.`}
            sections={[
                { h: "Our goal", p: "We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA. This is an ongoing effort, and we do not claim that every page fully conforms at all times." },
                { h: "What we have done", list: ["Text and form contrast checked against WCAG AA ratios", "Keyboard navigation with visible focus indicators and a skip-to-content link", "Labelled form fields with clear error messages", "Descriptive page structure with headings and landmarks", "Motion limited to larger screens and turned off when your device requests reduced motion", "Pages that work at 200% zoom and on small screens"] },
                { h: "Known limitations", p: "Some third-party content, such as linked map services and the form provider, is outside our direct control and may not fully meet these standards." },
                { h: "Feedback and help", p: <>If you have trouble using any part of this website, or need information in another format, contact us at <Mail /> or <Tel />. Tell us the page and the problem, and we will work to provide the information another way and fix the issue.</> },
            ]}
        />
    )
}

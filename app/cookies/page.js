import { site } from "@/lib/site"
import { meta } from "@/lib/seo"
import LegalPage, { Mail } from "@/components/dl/LegalPage"

const path = "/cookies/"
export const metadata = meta({ title: `Cookie Policy | ${site.name}`, description: `How the ${site.name} website uses cookies and similar technologies.`, path, noindex: true })

export default function Cookies() {
    return (
        <LegalPage title="Cookie Policy" path={path}
            intro="Cookies are small files a website stores in your browser. This page explains how this website uses them."
            sections={[
                { h: "What this website uses", p: ["This website does not set advertising, analytics or tracking cookies, and it does not use tracking pixels or similar technologies.", "Fonts are served from our own website rather than a third-party font service. The cost calculator runs in your browser and does not store what you enter."] },
                { h: "Form submissions", p: "When you submit the site audit request form, your entries are sent to our form provider, Jotform. Jotform may process technical information such as your IP address under its own privacy policy." },
                { h: "Third-party sites", p: "If you follow a link to another website, such as Google Maps, that website may set its own cookies under its own policy." },
                { h: "Managing cookies", p: "You can block or delete cookies in your browser settings. Because this website does not depend on cookies, it will keep working if you block them." },
                { h: "Changes", p: "If we add analytics or other cookies in the future, we will update this policy and, where required, ask for your consent first." },
                { h: "Contact", p: <>Questions: <Mail />.</> },
            ]}
        />
    )
}

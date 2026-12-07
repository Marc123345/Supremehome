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
                { h: "What this website uses", p: ["This website itself does not set advertising, analytics or tracking cookies, and it does not use tracking pixels or similar technologies.", "Fonts are served from our own website rather than a third-party font service. The cost calculator runs in your browser and does not store what you enter."] },
                { h: "The audit request form (Jotform)", p: "The site audit request form is provided by Jotform and embedded on our pages. When the form loads, Jotform may set its own cookies or similar technologies (for example to keep the form working, prevent spam and save progress) and may process technical information such as your IP address, under Jotform\u2019s own privacy and cookie policies. Your form entries are sent to Jotform on our behalf." },
                { h: "Third-party sites", p: "If you follow a link to another website, such as Google Maps, that website may set its own cookies under its own policy." },
                { h: "Managing cookies", p: "You can block or delete cookies in your browser settings. Because this website does not depend on cookies, it will keep working if you block them." },
                { h: "Changes", p: "If we add analytics or other cookies in the future, we will update this policy and, where required, ask for your consent first." },
                { h: "Contact", p: <>Questions: <Mail />.</> },
            ]}
        />
    )
}

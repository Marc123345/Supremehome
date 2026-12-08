import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"
import { site } from "@/lib/site"
import { FOOTER_SYSTEMS, FOOTER_SUBSTRATES, FOOTER_LOCATIONS, RESOURCES } from "./nav"
import Logo from "./Logo"
import CtaButton from "./CtaButton"
import { LEGAL_LINKS } from "./LegalPage"

// footer (Ridgeline): one near-black block. Logo, a line and the action on top, five link
// columns, then legal links and the planning disclaimer under a hairline.
export default function Footer() {
    const year = new Date().getFullYear()
    const link = "inline-flex min-h-[36px] items-center text-[1rem] text-white/75 transition-colors hover:text-white"
    const head = "mb-3 text-[0.9375rem] font-[600] text-white"
    const col = (title, items) => (
        <div>
            <h3 className={head}>{title}</h3>
            <ul>{items.map((i) => <li key={i.href}><Link href={i.href} className={link}>{i.label}</Link></li>)}</ul>
        </div>
    )

    return (
        <footer className="bg-[var(--surface-dark)] text-white">
            <div className="shell py-16 lg:py-20">
                <div className="grid gap-8 border-b border-white/15 pb-12 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-7">
                        <Logo light size="lg" />
                        <p className="mt-6 max-w-[52ch] text-[1.0625rem] leading-[1.65] text-white/75">
                            Commercial and industrial roof restoration across Illinois. We find the moisture first, then specify the silicone, acrylic or urethane system the roof can support.
                        </p>
                    </div>
                    <div className="lg:col-span-5 lg:text-right">
                        <CtaButton className="dl-btn dl-btn--amber" />
                    </div>
                </div>

                <div className="grid gap-10 pt-12 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_1.25fr]">
                    {col("Systems", FOOTER_SYSTEMS)}
                    {col("Roof types", FOOTER_SUBSTRATES)}
                    {col("Illinois markets", FOOTER_LOCATIONS)}
                    {col("Resources", [...RESOURCES, { href: "/projects/", label: "Our Work" }, { href: "/blog/", label: "Blog" }, { href: "/contact/", label: "Contact" }].filter((v, i, a) => a.findIndex((x) => x.href === v.href) === i))}
                    <div>
                        <h3 className={head}>Get in touch</h3>
                        <ul className="space-y-3 text-[1rem] text-white/75">
                            <li className="flex items-center gap-3"><Phone size={16} className="shrink-0" aria-hidden /><a href={site.phoneHref} className="hover:text-white">{site.phoneDisplay}</a></li>
                            <li className="flex items-center gap-3"><Mail size={16} className="shrink-0" aria-hidden /><a href={`mailto:${site.email}`} className="[overflow-wrap:anywhere] hover:text-white">{site.email}</a></li>
                            <li className="flex items-start gap-3"><MapPin size={16} className="mt-1 shrink-0" aria-hidden /><span>{site.address.street}<br />{site.address.city}, {site.address.region} {site.address.zip}</span></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-14 grid gap-4 border-t border-white/15 pt-8 text-[0.9375rem] text-white/70 lg:grid-cols-2 lg:gap-12">
                    <div>
                        <p>© {year} {site.name}. All rights reserved.</p>
                        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                            {[...LEGAL_LINKS, { href: "/site-map/", label: "Sitemap" }].map((l) => <li key={l.href}><Link href={l.href} className="inline-flex min-h-[32px] items-center underline underline-offset-4 hover:text-white">{l.label}</Link></li>)}
                            <li><a href="/sitemap.xml" className="inline-flex min-h-[32px] items-center underline underline-offset-4 hover:text-white">XML Sitemap</a></li>
                        </ul>
                    </div>
                    <p className="leading-[1.6] lg:text-right">
                        Cost ranges and tax notes on this site are for preliminary planning. Final scope and pricing follow an on-site audit; confirm tax treatment with your CPA. <Link href="/disclaimer/" className="underline underline-offset-4 hover:text-white">Full disclaimer</Link>.
                    </p>
                </div>
            </div>
        </footer>
    )
}

import Link from "next/link"
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react"
import { site } from "@/lib/site"
import { FOOTER_SYSTEMS, FOOTER_SUBSTRATES, FOOTER_LOCATIONS, RESOURCES } from "./nav"
import Logo from "./Logo"
import { LEGAL_LINKS } from "./LegalPage"

// Supremehome footer: split panel (slate left, white right) over a solid accent bottom bar,
// with the two-line display tagline above the closing action.
export default function Footer() {
    const year = new Date().getFullYear()
    const link = "inline-flex min-h-[32px] items-center text-[1rem] transition-colors"

    return (
        <footer>
            <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="px-[var(--gutter)] py-14 text-white lg:py-20" style={{ background: "var(--surface-dark)" }}>
                    <div className="mb-8"><Logo light size="lg" /></div>
                    <p className="mb-10 max-w-md text-[1.02rem] leading-[1.75] text-white/85">
                        Fluid-applied commercial and industrial roof restoration across Illinois. Infrared moisture surveys and core cuts first, then the silicone, acrylic or urethane system the roof can actually support.
                    </p>

                    <div className="grid gap-10 sm:grid-cols-2">
                        <div>
                            <h3 className="mb-4 font-display text-[1.6rem] uppercase leading-none">Systems</h3>
                            <ul className="space-y-1">
                                {FOOTER_SYSTEMS.map((i) => <li key={i.href}><Link href={i.href} className={`${link} text-white/85 hover:text-white`}>{i.label}</Link></li>)}
                            </ul>
                        </div>
                        <div>
                            <h3 className="mb-4 font-display text-[1.6rem] uppercase leading-none">Substrates</h3>
                            <ul className="space-y-1">
                                {FOOTER_SUBSTRATES.map((i) => <li key={i.href}><Link href={i.href} className={`${link} text-white/85 hover:text-white`}>{i.label}</Link></li>)}
                            </ul>
                        </div>
                    </div>

                    <div className="mt-12 space-y-4 text-[1rem]">
                        <div className="flex items-start gap-3">
                            <MapPin size={16} className="mt-1 shrink-0" />
                            <span>{site.address.street}<br />{site.address.city}, {site.address.region} {site.address.zip}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Phone size={16} className="shrink-0" />
                            <a href={site.phoneHref} className="hover:underline">{site.phoneDisplay}</a>
                        </div>
                        <div className="flex items-center gap-3">
                            <Mail size={16} className="shrink-0" />
                            <a href={`mailto:${site.email}`} className="break-all hover:underline">{site.email}</a>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col bg-white px-[var(--gutter)] py-14 lg:py-20">
                    <div className="grid gap-10 sm:grid-cols-2">
                        <div>
                            <h3 className="mb-4 font-display text-[1.6rem] uppercase leading-none">Illinois markets</h3>
                            <ul className="space-y-1">
                                {FOOTER_LOCATIONS.map((i) => <li key={i.href}><Link href={i.href} className={`${link} text-[var(--text-muted)] hover:text-[var(--accent)]`}>{i.label}</Link></li>)}
                            </ul>
                        </div>
                        <div>
                            <h3 className="mb-4 font-display text-[1.6rem] uppercase leading-none">Resources</h3>
                            <ul className="space-y-1">
                                {RESOURCES.map((i) => <li key={i.href}><Link href={i.href} className={`${link} text-[var(--text-muted)] hover:text-[var(--accent)]`}>{i.label}</Link></li>)}
                                <li><Link href="/projects/" className={`${link} text-[var(--text-muted)] hover:text-[var(--accent)]`}>Our Work</Link></li>
                                <li><Link href="/blog/" className={`${link} text-[var(--text-muted)] hover:text-[var(--accent)]`}>Blog</Link></li>
                                <li><Link href="/contact/" className={`${link} text-[var(--text-muted)] hover:text-[var(--accent)]`}>Contact</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="mt-auto pt-12">
                        <div className="border-t border-[var(--border)] pt-10">
                            <p className="font-display uppercase" style={{ fontSize: "clamp(28px, 3vw, 42px)", lineHeight: 1.08 }}>
                                Assess first.
                                <br />
                                <span className="text-[var(--accent)]">Restore where it makes sense.</span>
                            </p>
                            <Link href="/contact/" className="group mt-7 inline-flex items-center gap-2.5 text-[1rem] font-bold text-[var(--accent)]">
                                Request a commercial site audit
                                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-start justify-between gap-3 bg-[var(--accent)] px-[var(--gutter)] py-5 text-white sm:flex-row sm:items-center">
                <div className="text-[0.95rem]">
                    <p>© {year} {site.name}. All rights reserved.</p>
                    <ul className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                        {LEGAL_LINKS.map((l) => <li key={l.href}><Link href={l.href} className="inline-flex min-h-[28px] items-center underline underline-offset-2 hover:no-underline">{l.label}</Link></li>)}
                    </ul>
                </div>
                <p className="max-w-2xl text-[0.95rem] sm:text-right">
                    Cost ranges and tax notes on this site are for preliminary planning. Final scope and pricing follow an on-site audit; confirm tax treatment with your CPA. <Link href="/disclaimer/" className="underline underline-offset-2">Full disclaimer</Link>.
                </p>
            </div>
        </footer>
    )
}

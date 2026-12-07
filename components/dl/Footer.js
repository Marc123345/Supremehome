import Link from "next/link"
import Logo from "./Logo"
import { site } from "@/lib/site"
import { SYSTEMS, SUBSTRATES, LOCATIONS } from "@/lib/content"

// Azzle Footer_03: giant "Let's talk" split heading, three contact tiles, link columns.
const col = "flex flex-col gap-y-5"
const h = "font-display text-[19px] font-semibold tracking-normal text-white"
const ul = "m-0 flex list-none flex-col gap-y-2.5 p-0 text-[15.5px]"
const a = "text-[#CBD5E1] hover:text-amber-light"
const tile = "block rounded-[10px] bg-slate-2 px-8 py-5 text-center font-display text-[18px] font-bold leading-[1.33] text-white transition-all duration-300 hover:bg-amber-dark xl:text-[22px]"

export default function Footer() {
    return (
        <footer className="bg-slate text-[#CBD5E1]">
            <div className="py-20 xl:py-[120px]">
                <div className="global-container">
                    <div className="grid items-center gap-8 md:grid-cols-2">
                        <h2 className="font-display text-[56px] font-medium leading-none text-white md:text-[80px] xl:text-[110px]">Let&rsquo;s talk</h2>
                        <p className="text-lg font-semibold leading-[1.4] text-white md:text-xl lg:text-2xl">
                            Book a documented roof condition audit: infrared moisture survey, core cuts and a written restoration vs. tear-off comparison for your facility.
                        </p>
                    </div>
                    <div className="mt-11 grid grid-cols-1 gap-5 md:grid-cols-3">
                        <a href={`mailto:${site.email}`} className={`${tile} break-all`}>{site.email}</a>
                        <a href={site.phoneHref} className={`${tile} font-mono`}>{site.phoneDisplay}</a>
                        <address className={`${tile} not-italic`}>{site.address.street}, {site.address.city}</address>
                    </div>
                </div>

                <div className="global-container mt-20">
                    <div className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
                        <div className={`${col} max-w-sm`}>
                            <Logo light />
                            <p className="m-0 text-[15.5px] leading-[1.7]">Fluid-applied commercial and industrial roof restoration across Greater Chicagoland, the I-80/I-55 logistics corridors, Rockford, Peoria and Central Illinois.</p>
                            <address className="text-[15px] not-italic leading-[1.8]">{site.address.street}<br />{site.address.city}, {site.address.region} {site.address.zip}</address>
                        </div>
                        <div className={col}><h3 className={h}>Systems</h3><ul className={ul}>{SYSTEMS.map((s) => <li key={s.slug}><Link className={a} href={`/systems/${s.slug}/`}>{s.name}</Link></li>)}</ul></div>
                        <div className={col}><h3 className={h}>Substrates</h3><ul className={ul}>{SUBSTRATES.map((s) => <li key={s.slug}><Link className={a} href={`/substrates/${s.slug}/`}>{s.name}</Link></li>)}</ul></div>
                        <div className={col}><h3 className={h}>Locations</h3><ul className={ul}>{LOCATIONS.map((l) => <li key={l.slug}><Link className={a} href={`/locations/${l.slug}/`}>{l.name}</Link></li>)}</ul></div>
                        <div className={col}>
                            <h3 className={h}>Resources</h3>
                            <ul className={ul}>
                                <li><Link className={a} href="/illinois-commercial-roof-cost-calculator/">Illinois Cap-Ex Calculator</Link></li>
                                <li><Link className={a} href="/commercial-roof-inspection-protocol/">Roof Inspection Protocol</Link></li>
                                <li><Link className={a} href="/section-179-roofing-tax-deduction-illinois/">Section 179 Roofing Tax Guide</Link></li>
                                <li><Link className={a} href="/case-studies/">Case Studies</Link></li>
                                <li><Link className={a} href="/contact/">Contact</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div className="border-t border-white/10">
                <div className="global-container flex flex-col justify-between gap-2 py-6 text-[13.5px] text-[#94A3B8] md:flex-row">
                    <span>© 2026 {site.name}. Commercial &amp; industrial roofing, Illinois.</span>
                    <span>Tax references are general information, not tax advice. Consult your CPA.</span>
                </div>
            </div>
        </footer>
    )
}

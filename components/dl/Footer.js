import Link from "next/link"
import Logo from "./Logo"
import { site } from "@/lib/site"
import { SYSTEMS, SUBSTRATES, LOCATIONS } from "@/lib/content"

export default function Footer() {
    const y = 2026
    return (
        <footer className="dl-footer">
            <div className="container">
                <div className="dl-footer__grid">
                    <div>
                        <Logo light />
                        <p style={{ marginTop: 18, lineHeight: 1.7 }}>Fluid-applied commercial and industrial roof restoration across Greater Chicagoland, the I-80/I-55 logistics corridors, Rockford, Peoria and Central Illinois.</p>
                        <address style={{ fontStyle: "normal", lineHeight: 1.8 }}>
                            {site.address.street}<br />{site.address.city}, {site.address.region} {site.address.zip}<br />
                            <a href={site.phoneHref} className="mono">{site.phoneDisplay}</a><br />
                            <a href={`mailto:${site.email}`}>{site.email}</a>
                        </address>
                    </div>
                    <div>
                        <h3>Systems</h3>
                        <ul>{SYSTEMS.map((s) => <li key={s.slug}><Link href={`/systems/${s.slug}/`}>{s.name}</Link></li>)}</ul>
                    </div>
                    <div>
                        <h3>Substrates</h3>
                        <ul>{SUBSTRATES.map((s) => <li key={s.slug}><Link href={`/substrates/${s.slug}/`}>{s.name}</Link></li>)}</ul>
                    </div>
                    <div>
                        <h3>Locations</h3>
                        <ul>{LOCATIONS.map((l) => <li key={l.slug}><Link href={`/locations/${l.slug}/`}>{l.name}</Link></li>)}</ul>
                    </div>
                    <div>
                        <h3>Resources</h3>
                        <ul>
                            <li><Link href="/illinois-commercial-roof-cost-calculator/">Illinois Cap-Ex Calculator</Link></li>
                            <li><Link href="/commercial-roof-inspection-protocol/">Roof Inspection Protocol</Link></li>
                            <li><Link href="/section-179-roofing-tax-deduction-illinois/">Section 179 Roofing Tax Guide</Link></li>
                            <li><Link href="/case-studies/">Case Studies</Link></li>
                            <li><Link href="/contact/">Contact</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="dl-footer__bottom">
                    <span>© {y} {site.name}. Commercial &amp; industrial roofing, Illinois.</span>
                    <span>Tax references are general information, not tax advice. Consult your CPA.</span>
                </div>
            </div>
        </footer>
    )
}

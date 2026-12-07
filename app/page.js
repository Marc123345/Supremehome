import Link from "next/link"
import { site } from "@/lib/site"
import { meta, graph, contractorSchema, websiteSchema, faqSchema } from "@/lib/seo"
import { FREEZE_THAW, HOME_FAQS, PROTOCOL, SUBSTRATES, SYSTEMS, LOCATIONS, CASE_STUDIES } from "@/lib/content"
import TrustStrip from "@/components/dl/TrustStrip"
import SectionTitle from "@/components/dl/SectionTitle"
import { CompareTable } from "@/components/dl/Tables"
import Faq from "@/components/dl/Faq"
import CtaButton from "@/components/dl/CtaButton"
import IntakeForm from "@/components/dl/IntakeForm"
import JsonLd from "@/components/dl/JsonLd"
import { ProtocolSteps, CaseRecord } from "@/components/dl/Blocks"

export const metadata = meta({
    title: "Commercial Roof Coating Illinois | Drylanders Roofing & Tuckpointing",
    description:
        "Fluid-applied commercial roof restoration across Illinois. Silicone, acrylic and urethane systems at typically 50%–70% lower capital cost than tear-off, with 10- to 20-year manufacturer NDL warranties.",
    path: "/",
})

const elk = CASE_STUDIES[0]

export default function Home() {
    return (
        <>
            <JsonLd data={graph(contractorSchema(), websiteSchema(), faqSchema(HOME_FAQS, "/"))} />

            {/* Hero: 5-second clarity + dual commercial pathing */}
            <section className="dl-hero">
                <div className="dl-hero__bg" style={{ backgroundImage: "url(/assets/images/dl/inspector-roof-1600.webp)" }} aria-hidden="true"></div>
                <div className="container">
                    <div className="dl-hero__inner">
                        <p className="dl-eyebrow">Engineered Fluid-Applied Roof Restoration | Illinois Commercial &amp; Industrial Facilities</p>
                        <h1>Stop Illinois Freeze-Thaw Roof Leaks. Avoid Capital-Intensive Tear-Offs.</h1>
                        <p className="dl-hero__sub">
                            Extend commercial roof service life by 10 to 20 years at typically 50% to 70% lower capital cost than full membrane replacement. Engineered silicone and urethane restoration systems tailored to Illinois climates, backed by independent third-party testing and manufacturer No Dollar Limit (NDL) warranties.
                        </p>
                        <div className="dl-hero__ctas">
                            <CtaButton />
                            <Link href="/illinois-commercial-roof-cost-calculator/" className="dl-btn dl-btn--ghost">Launch Illinois Commercial Cap-Ex Calculator</Link>
                        </div>
                        <div className="dl-paths">
                            <a href={site.phoneHref} className="dl-path">
                                <span className="dl-path__tag">Path A · Urgent Leak / Active Water Infiltration</span>
                                <span className="dl-path__title">Rapid Commercial Diagnostic</span>
                                <span className="dl-path__text">Moisture survey and active leak mitigation. Call technical dispatch: {site.phoneDisplay}</span>
                            </a>
                            <Link href="/commercial-roof-inspection-protocol/" className="dl-path">
                                <span className="dl-path__tag">Path B · Planned Cap-Ex / Asset Life Extension</span>
                                <span className="dl-path__title">Long-Term Asset Restoration Assessment</span>
                                <span className="dl-path__text">Section 179 / Treas. Reg. § 1.263(a)-3 feasibility and 10- to 20-year NDL budget modeling.</span>
                            </Link>
                        </div>
                        <p className="dl-hero__micro">
                            Certified Applicator: {site.manufacturers.join(", ")} | Compliant with ASTM D6694 &amp; ASTM D6083 | UL Class A Fire Rated | Up to 20-Year NDL Coverage Available
                        </p>
                    </div>
                </div>
            </section>

            <TrustStrip />

            {/* Section A */}
            <section className="dl-sec">
                <div className="container">
                    <SectionTitle tagline="The Illinois Cap-Ex Arbitrage" title="Protect Facility Capital: Fluid-Applied Restoration vs. Complete Membrane Replacement">
                        Commercial property directors, asset managers, and plant operations executives across Illinois face steep economic friction when aging low-slope roofs begin to fail. Traditional tear-off and replacement cycles trigger severe logistical, financial, and operational penalties. Fluid-applied roof restoration delivers an engineered alternative that renews structural integrity while stabilizing facility budgets.
                    </SectionTitle>
                    <CompareTable />
                </div>
            </section>

            {/* Section B */}
            <section className="dl-sec dl-sec--slate">
                <div className="container">
                    <SectionTitle light tagline="Engineered for Midwest Freeze-Thaw Extremes" title={FREEZE_THAW.heading}>{FREEZE_THAW.intro}</SectionTitle>
                    <div className="dl-split">
                        <div>
                            <h3 style={{ fontSize: 22, marginBottom: 14 }}>The Failure Mechanisms</h3>
                            <ul className="dl-checks">{FREEZE_THAW.failures.map(([t, d]) => <li key={t}><strong>{t}:</strong> {d}</li>)}</ul>
                        </div>
                        <div>
                            <h3 style={{ fontSize: 22, marginBottom: 14 }}>The Fluid-Applied Engineering Solution</h3>
                            <ul className="dl-checks">{FREEZE_THAW.solutions.map(([t, d]) => <li key={t}><strong>{t}:</strong> {d}</li>)}</ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section C */}
            <section className="dl-sec">
                <div className="container">
                    <SectionTitle tagline="Substrate & Coating System Selector Grid" title="Tailored Formulations for Every Commercial Deck" />
                    <div className="dl-grid">
                        {SUBSTRATES.map((s) => (
                            <Link key={s.slug} href={`/substrates/${s.slug}/`} className="dl-card">
                                <span className="dl-card__icon"><span className={s.icon} aria-hidden="true"></span></span>
                                <span className="dl-card__code">{s.short}</span>
                                <h3>{s.name}</h3>
                                <span className="dl-card__label">Primary Problem</span>
                                <p>{s.problem}</p>
                                <span className="dl-card__label">Engineered Solution</span>
                                <p>{s.solution}</p>
                                <span className="dl-card__more">Substrate diagnostics →</span>
                            </Link>
                        ))}
                        <Link href="/illinois-commercial-roof-cost-calculator/" className="dl-card" style={{ background: "var(--dl-concrete)" }}>
                            <span className="dl-card__code">Cap-Ex Model</span>
                            <h3>Not sure what is on your roof?</h3>
                            <p>Model restoration vs. tear-off by substrate, ponding condition, warranty term and county, then validate it with an on-site audit.</p>
                            <span className="dl-card__more">Launch the calculator →</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Systems (template services cards) */}
            <section className="dl-sec dl-sec--concrete">
                <div className="container">
                    <SectionTitle tagline="Restoration Systems" title="Four fluid-applied systems, specified after the diagnostic audit" />
                    <div className="row">
                        {SYSTEMS.map((s) => (
                            <div key={s.slug} className="col-xl-3 col-lg-6 col-md-6" style={{ marginBottom: 24 }}>
                                <div className="services-four__single" style={{ height: "100%" }}>
                                    <div className="services-four__icon"><span className={s.icon} aria-hidden="true"></span></div>
                                    <p className="mono" style={{ fontSize: 12.5, color: "var(--dl-amber-dark)", margin: "0 0 4px" }}>{s.standard}</p>
                                    <h3 className="services-four__title"><Link href={`/systems/${s.slug}/`}>{s.name}</Link></h3>
                                    <p className="services-four__text">{s.card}</p>
                                    <div className="services-four__read-more">
                                        <Link href={`/systems/${s.slug}/`}>System specification<span className="icon-right-arrow" aria-hidden="true"></span></Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section D */}
            <section className="dl-sec dl-sec--slate">
                <div className="container">
                    <SectionTitle light tagline="Restoration Protocol" title="The 5-Step Commercial Restoration Protocol" />
                    <ProtocolSteps steps={PROTOCOL} />
                </div>
            </section>

            {/* Section E */}
            <section className="dl-sec">
                <div className="container">
                    <SectionTitle tagline="Illinois Regional Proof & Featured Project Log" title={`Case Study: ${elk.title.replace("Terminal", "Facility")}`} />
                    <div className="dl-split">
                        <div>
                            <ul className="dl-checks">{elk.narrative.map(([t, d]) => <li key={t}><strong>{t}:</strong> {d}</li>)}</ul>
                            <div style={{ marginTop: 24 }}><Link href="/case-studies/" className="dl-btn dl-btn--outline">All Illinois project records</Link></div>
                        </div>
                        <CaseRecord cs={elk} />
                    </div>
                </div>
            </section>

            {/* Section F */}
            <section className="dl-sec dl-sec--concrete">
                <div className="container">
                    <SectionTitle tagline="Direct Answers" title="Illinois Commercial Roof Coating Questions" />
                    <Faq items={HOME_FAQS} />
                </div>
            </section>

            {/* Locations + intake */}
            <section className="dl-sec">
                <div className="container">
                    <div className="dl-split" style={{ alignItems: "start" }}>
                        <div>
                            <SectionTitle tagline="Statewide Illinois Coverage" title="Greater Chicagoland, the I-80/I-55 logistics corridors, Rockford, Peoria and Central Illinois" />
                            <ul className="dl-checks">
                                {LOCATIONS.map((l) => (
                                    <li key={l.slug}><strong><Link href={`/locations/${l.slug}/`} style={{ color: "inherit" }}>{l.name}</Link>:</strong> {l.substrates}</li>
                                ))}
                            </ul>
                        </div>
                        <IntakeForm heading="Schedule Comprehensive On-Site Roof Audit" />
                    </div>
                </div>
            </section>
        </>
    )
}

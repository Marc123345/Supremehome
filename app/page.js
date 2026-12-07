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
import { ProtocolSteps, CaseRecord, Checks } from "@/components/dl/Blocks"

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

            {/* Hero: Azzle Home 3 split headline + full-width image, spec dual commercial pathing */}
            <section className="dl-hero">
                <div className="global-container">
                    <p className="dl-eyebrow">Engineered Fluid-Applied Roof Restoration | Illinois Commercial &amp; Industrial Facilities</p>
                    <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.7fr)_1fr] lg:gap-14">
                        <h1>Stop Illinois Freeze-Thaw Roof Leaks. Avoid Capital-Intensive Tear-Offs.</h1>
                        <div className="flex flex-col gap-7">
                            <p className="dl-hero__sub m-0">
                                Extend commercial roof service life by 10 to 20 years at typically 50% to 70% lower capital cost than full membrane replacement. Engineered silicone and urethane restoration systems tailored to Illinois climates, backed by independent third-party testing and manufacturer No Dollar Limit (NDL) warranties.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <CtaButton />
                                <Link href="/illinois-commercial-roof-cost-calculator/" className="dl-btn dl-btn--outline">Launch Illinois Commercial Cap-Ex Calculator</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="dl-hero__img">
                    <img src="/img/inspector-roof-1600.webp" alt="Roof inspector assessing a commercial low-slope roof in Illinois" width="1600" height="700" className="max-h-[620px] object-cover" fetchPriority="high" />
                </div>
                <div className="global-container mt-8">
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
            </section>

            <div className="mt-14"><TrustStrip /></div>

            {/* Section A: Home 3 promo block, centred headline */}
            <section className="dl-sec">
                <div className="global-container">
                    <SectionTitle center tagline="The Illinois Cap-Ex Arbitrage" title="Protect Facility Capital: Fluid-Applied Restoration vs. Complete Membrane Replacement">
                        Commercial property directors, asset managers, and plant operations executives across Illinois face steep economic friction when aging low-slope roofs begin to fail. Traditional tear-off and replacement cycles trigger severe logistical, financial, and operational penalties. Fluid-applied roof restoration delivers an engineered alternative that renews structural integrity while stabilizing facility budgets.
                    </SectionTitle>
                    <CompareTable />
                </div>
            </section>

            {/* Section B: Home 3 content-1 / content-2 alternating image + labelled text */}
            <section className="dl-sec bg-sand">
                <div className="global-container">
                    <SectionTitle tagline="Engineered for Midwest Freeze-Thaw Extremes" title={FREEZE_THAW.heading}>{FREEZE_THAW.intro}</SectionTitle>
                    <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_1.3fr] lg:gap-[60px] xl:gap-x-[94px]">
                        <img src="/img/tpo-crew-800.webp" alt="Crew inspecting seams on a commercial single-ply roof" width="800" height="840" loading="lazy" className="h-auto w-full rounded-[20px]" />
                        <div>
                            <h3 className="mb-2 font-display text-[28px] font-medium leading-tight md:text-[36px]">The Failure Mechanisms</h3>
                            <Checks items={FREEZE_THAW.failures} />
                        </div>
                    </div>
                    <div className="mt-16 grid items-center gap-10 md:grid-cols-[1.3fr_minmax(0,1fr)] lg:gap-[60px] xl:gap-x-[94px]">
                        <div className="order-2 md:order-1">
                            <h3 className="mb-2 font-display text-[28px] font-medium leading-tight md:text-[36px]">The Fluid-Applied Engineering Solution</h3>
                            <Checks items={FREEZE_THAW.solutions} />
                        </div>
                        <img src="/img/crew-spraying-800.webp" alt="Applicator spraying fluid-applied coating across a low-slope roof" width="800" height="840" loading="lazy" className="order-1 h-auto w-full rounded-[20px] md:order-2" />
                    </div>
                </div>
            </section>

            {/* Section C: substrate selector grid */}
            <section className="dl-sec">
                <div className="global-container">
                    <SectionTitle center tagline="Substrate & Coating System Selector Grid" title="Tailored Formulations for Every Commercial Deck" />
                    <div className="dl-grid">
                        {SUBSTRATES.map((s) => (
                            <Link key={s.slug} href={`/substrates/${s.slug}/`} className="dl-card border-2 border-steel">
                                <span className="dl-card__code">{s.short}</span>
                                <h3>{s.name}</h3>
                                <span className="dl-card__label">Primary Problem</span>
                                <p>{s.problem}</p>
                                <span className="dl-card__label">Engineered Solution</span>
                                <p>{s.solution}</p>
                                <span className="dl-card__more">Substrate diagnostics →</span>
                            </Link>
                        ))}
                        <Link href="/illinois-commercial-roof-cost-calculator/" className="dl-card bg-slate text-[#CBD5E1]">
                            <span className="dl-card__code text-amber-light">Cap-Ex Model</span>
                            <h3 className="text-white">Not sure what is on your roof?</h3>
                            <p>Model restoration vs. tear-off by substrate, ponding condition, warranty term and county, then validate it with an on-site audit.</p>
                            <span className="dl-card__more text-white">Launch the calculator →</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Section D: Home 3 black "solutions" panel with dark hover cards */}
            <section className="dl-sec dl-sec--slate">
                <div className="dl-panel__lines" aria-hidden="true">{Array.from({ length: 8 }).map((_, i) => <span key={i} />)}</div>
                <div className="global-container">
                    <SectionTitle center light tagline="Restoration Protocol" title="The 5-Step Commercial Restoration Protocol" />
                    <ProtocolSteps steps={PROTOCOL} />
                </div>
            </section>

            {/* Systems: Home 3 team-card style image cards */}
            <section className="dl-sec">
                <div className="global-container">
                    <SectionTitle center tagline="Restoration Systems" title="Four fluid-applied systems, specified after the diagnostic audit" />
                    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                        {SYSTEMS.map((s) => (
                            <Link key={s.slug} href={`/systems/${s.slug}/`} className="group flex flex-col rounded-[20px] bg-sand p-4 text-slate">
                                <span className="block aspect-[4/3] overflow-hidden rounded-[14px] bg-steel">
                                    <img src={`/img/${s.image}-800.webp`} alt="" width="800" height="600" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                </span>
                                <span className="mt-5 px-2 font-mono text-[12px] uppercase tracking-[0.06em] text-amber-dark">{s.standard}</span>
                                <span className="mt-1 px-2 font-display text-[24px] font-bold leading-tight group-hover:text-amber-dark">{s.name}</span>
                                <span className="mt-2 px-2 pb-2 text-[15.5px] leading-[1.55] text-ink">{s.card}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section E: featured project */}
            <section className="dl-sec bg-sand">
                <div className="global-container">
                    <SectionTitle tagline="Illinois Regional Proof & Featured Project Log" title={`Case Study: ${elk.title.replace("Terminal", "Facility")}`} />
                    <div className="dl-split">
                        <div>
                            <Checks items={elk.narrative} />
                            <div className="mt-8"><Link href="/case-studies/" className="dl-btn dl-btn--outline">All Illinois project records</Link></div>
                        </div>
                        <CaseRecord cs={elk} />
                    </div>
                </div>
            </section>

            {/* Section F: FAQ (Azzle accordion) */}
            <section className="dl-sec">
                <div className="global-container">
                    <SectionTitle center tagline="Direct Answers" title="Illinois Commercial Roof Coating Questions" />
                    <div className="mx-auto max-w-[1000px]"><Faq items={HOME_FAQS} /></div>
                </div>
            </section>

            {/* Locations + intake */}
            <section className="dl-sec bg-sand">
                <div className="global-container">
                    <div className="dl-split">
                        <div>
                            <p className="dl-eyebrow">Statewide Illinois Coverage</p>
                            <h2 className="mb-8 font-display text-[30px] font-medium leading-[1.1] md:text-[40px]">Greater Chicagoland, the I-80/I-55 corridors, Rockford, Peoria and Central Illinois</h2>
                            <ul className="dl-checks">
                                {LOCATIONS.map((l) => (
                                    <li key={l.slug}><strong><Link href={`/locations/${l.slug}/`} className="text-inherit hover:underline">{l.name}</Link>:</strong> {l.substrates}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="lg:sticky lg:top-28"><IntakeForm heading="Schedule Comprehensive On-Site Roof Audit" /></div>
                    </div>
                </div>
            </section>
        </>
    )
}

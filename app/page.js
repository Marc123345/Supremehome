import Link from "next/link"
import { Phone, ArrowRight } from "lucide-react"
import { site } from "@/lib/site"
import { meta, graph, contractorSchema, websiteSchema, faqSchema } from "@/lib/seo"
import { FREEZE_THAW, HOME_FAQS, PROTOCOL, SUBSTRATES, SYSTEMS, LOCATIONS } from "@/lib/content"
import { POSTS, formatDate } from "@/lib/blog"
import SectionTitle from "@/components/dl/SectionTitle"
import CapexCompare from "@/components/dl/CapexCompare"
import Faq from "@/components/dl/Faq"
import CtaButton from "@/components/dl/CtaButton"
import CtaBand from "@/components/dl/CtaBand"
import IntakeForm from "@/components/dl/IntakeForm"
import JsonLd from "@/components/dl/JsonLd"
import { ProtocolSteps, Checks } from "@/components/dl/Blocks"
import BeforeAfter from "@/components/dl/BeforeAfter"
import { PROJECTS } from "@/lib/projects"

export const metadata = meta({
    title: "Commercial Roof Coating Illinois | Drylanders Roofing & Tuckpointing",
    description:
        "Fluid-applied commercial roof restoration across Illinois. Silicone, acrylic and urethane restoration systems, specified after an infrared moisture survey, typically 50–75% less than a full tear-off and replacement.",
    path: "/",
})


const AUDIT_CRITERIA = [
    "Hidden moisture in the insulation, found by infrared and confirmed with core samples",
    "Seams, fasteners, flashings, curbs, drains and wall transitions",
    "Water still standing 48 hours after rain, and the low spots that hold it",
    "Earlier repairs and coatings, and whether a new system will bond to them",
    "How thick the coating must be for the service life you are budgeting for",
]

/**
 * Homepage, laid out on the sequence:
 *   1 hero (dark photo, left-weighted scrim)   6 blog guides (the dark band)
 *   2 (standards strip removed Dec 2026)       7 audit criteria + process spine
 *   3 restoration vs tear-off                  8 buyer questions
 *   4 failure vs solution (coequal panels)     9 coverage + intake
 *   5 substrate index + systems               10 final CTA (the only amber band)
 * Copy is the spec's Section 2, verbatim where the spec scripts it.
 */
export default function Home() {
    return (
        <>
            <JsonLd data={graph(contractorSchema(), websiteSchema(), faqSchema(HOME_FAQS, "/"))} />

            {/* 1 · Hero: copy left, the spec's two entry paths right, both inside the first viewport */}
            <section className="relative isolate overflow-hidden bg-[var(--surface-dark)]">
                <img src="/img/inspector-roof-1600.webp" alt="Roof inspector assessing a commercial low-slope roof in Illinois" width="1600" height="1067" fetchPriority="high" className="dl-kenburns absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]" />
                <div aria-hidden className="absolute inset-0 -z-10" style={{ background: "linear-gradient(90deg, rgba(15,23,42,0.95) 0%, rgba(15,23,42,0.88) 50%, rgba(15,23,42,0.66) 100%)" }} />

                <div className="shell relative py-14 lg:py-16 xl:py-20">
                    <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
                        <div className="dl-hero-in lg:col-span-7">
                            <p className="max-w-[60ch] text-[0.8125rem] font-[700] uppercase leading-[1.6] tracking-[0.14em] text-white/85 [text-wrap:balance]">
                                Commercial roof restoration<span aria-hidden className="text-[var(--accent-bright)]">&nbsp;|</span> Illinois facilities
                            </p>
                            <h1 className="mt-5 font-display uppercase leading-[1] text-white [font-size:clamp(2.5rem,1.4rem+3.2vw,4.25rem)]">
                                <span className="block [text-wrap:balance]">Stop Illinois <span className="whitespace-nowrap">Freeze-Thaw</span> Roof Leaks.</span>
                                <span className="mt-1 block text-[var(--accent-bright)] [text-wrap:balance]">Avoid <span className="whitespace-nowrap">Capital-Intensive</span> <span className="whitespace-nowrap">Tear-Offs.</span></span>
                            </h1>
                            <p className="mt-6 inline-flex flex-wrap items-baseline gap-x-2 border-l-[3px] border-[var(--accent-bright)] pl-4 font-display uppercase leading-[1.05] text-white [font-size:clamp(1.6rem,1.1rem+1.4vw,2.35rem)]">
                                Typically <span className="text-[var(--accent-bright)]"><span data-count="50">50</span>–<span data-count="75">75</span>% less</span> than a full replacement<a href="#offer-basis" className="text-[0.55em] text-white/70 no-underline" aria-label="See how the savings figure is calculated">*</a>
                            </p>
                            <p className="mt-5 max-w-[60ch] text-[1.0625rem] leading-[1.6] text-white/85 lg:text-[1.125rem]">
                                If your roof qualifies, a coating can typically add 10 to 20 years of life without a tear-off. We find the moisture first with an infrared survey and core samples, then specify a silicone or urethane system built for Illinois weather.
                            </p>
                            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
                                <CtaButton icon={false} />
                                <Link href="/illinois-commercial-roof-cost-calculator/" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[var(--r-control)] border border-white/40 px-5 text-[0.9375rem] font-[700] text-white transition-colors hover:border-white sm:justify-start">
                                    Estimate your savings
                                </Link>
                            </div>
                        </div>

                        {/* Spec: dual commercial pathing above the fold */}
                        <div className="dl-hero-tiles lg:col-span-5">
                            <div className="grid gap-px overflow-hidden rounded-[var(--r-frame)] border border-white/15 bg-white/15">
                                <a href={site.phoneHref} className="dl-tile group block bg-[rgba(15,23,42,0.86)] p-6 transition-colors hover:bg-[rgba(15,23,42,0.97)] lg:p-7">
                                    <span className="block text-[0.8125rem] font-[700] uppercase tracking-[0.12em] text-[var(--accent-bright)]">Leaking now?</span>
                                    <span className="mt-2 block text-[1.2rem] font-[700] text-white">Get the leak found and stopped</span>
                                    <span className="mt-1.5 block text-[0.95rem] leading-[1.55] text-white/75">Leak tracing, temporary repairs and a moisture survey.</span>
                                    <span className="mt-3 inline-flex items-center gap-2 text-[0.95rem] font-[700] text-white"><Phone size={15} className="text-[var(--accent-bright)]" /> Call {site.phoneDisplay}</span>
                                </a>
                                <Link href="/commercial-roof-inspection-protocol/" className="dl-tile group block bg-[rgba(15,23,42,0.86)] p-6 transition-colors hover:bg-[rgba(15,23,42,0.97)] lg:p-7">
                                    <span className="block text-[0.8125rem] font-[700] uppercase tracking-[0.12em] text-[var(--accent-bright)]">Planning ahead?</span>
                                    <span className="mt-2 block text-[1.2rem] font-[700] text-white">Find out if your roof can be restored</span>
                                    <span className="mt-1.5 block text-[0.95rem] leading-[1.55] text-white/75">A written assessment with a 10- to 20-year cost comparison and tax notes for your CPA.</span>
                                    <span className="mt-3 inline-flex items-center gap-2 text-[0.95rem] font-[700] text-white">See what the audit covers <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
                                </Link>
                            </div>
                        </div>
                    </div>

                    <p className="mt-10 border-t border-white/15 pt-5 max-w-[90ch] text-[0.875rem] leading-[1.6] text-white/80">
                        Silicone to ASTM D6694 <span aria-hidden>·</span> Acrylic to ASTM D6083 <span aria-hidden>·</span> Infrared moisture surveys <span aria-hidden>·</span> Core samples before any coating
                    </p>
                </div>
            </section>

            {/* 3 · Section A: Cap-Ex arbitrage */}
            <section className="dl-sec">
                <div className="shell">
                    <div className="mb-12 grid gap-8 lg:grid-cols-12 lg:gap-16">
                        <div className="lg:col-span-6">
                            <p className="dl-eyebrow">Restore or replace?</p>
                            <h2 className="dl-h2">Restore the roof you have for a fraction of the cost of a new one</h2>
                        </div>
                        <div className="lg:col-span-6 lg:pt-8">
                            <p className="text-[var(--t-lead)] leading-[1.6] text-[var(--text-muted)]">
                                When an aging flat roof starts to fail, a tear-off brings disruption, disposal fees and an open roof along with the price. If the roof underneath is still sound, a coating extends its life with far less upheaval.
                            </p>
                        </div>
                    </div>
                    <CapexCompare />
                </div>
            </section>

            {/* 3b · Recent Drylanders work: real job photos */}
            <section className="dl-sec dl-sec--concrete" aria-labelledby="work-heading">
                <div className="shell grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
                    <div className="lg:col-span-5">
                        <p className="dl-eyebrow">Recent Drylanders Work</p>
                        <h2 id="work-heading" className="dl-h2">Before and after, from our own crews</h2>
                        <p className="mt-5 max-w-[56ch] text-[var(--t-lead)] leading-[1.6] text-[var(--text-muted)]">
                            Seams and edges sealed first, then the full roof coated. Drag the slider to see the same flat roof before and after.
                        </p>
                        <ul className="mt-7 grid grid-cols-3 gap-3">
                            {[["p2-after", "Coated flat roof on a brick building"], ["p3-coating", "White coating being rolled on a long flat roof"], ["p4-torch", "Torch-applied membrane on a roof replacement"]].map(([src, alt]) => (
                                <li key={src} className="aspect-square overflow-hidden rounded-[var(--r-frame)]">
                                    <img src={`/img/projects/${src}-800.webp`} alt={alt} width="800" height="800" loading="lazy" className="h-full w-full object-cover" />
                                </li>
                            ))}
                        </ul>
                        <Link href="/projects/" className="dl-btn dl-btn--dark mt-8">See all project photos</Link>
                    </div>
                    <div className="lg:col-span-7">
                        <BeforeAfter {...PROJECTS[0].beforeAfter} className="mx-auto max-w-[480px]" />
                    </div>
                </div>
            </section>

            {/* 4 · Section B: failure mechanisms vs engineering solution, as two coequal panels */}
            <section className="dl-sec dl-sec--concrete">
                <div className="shell">
                    <SectionTitle tagline="Built for Illinois winters" title={FREEZE_THAW.heading}>{FREEZE_THAW.intro}</SectionTitle>
                    <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
                        {[
                            { h: "What goes wrong", items: FREEZE_THAW.failures, img: "tpo-crew", alt: "Crew inspecting seams on a commercial single-ply roof" },
                            { h: "How a coating helps", items: FREEZE_THAW.solutions, img: "crew-spraying", alt: "Applicator spraying fluid-applied coating across a low-slope roof" },
                        ].map((p) => (
                            <article key={p.h} className="flex flex-col overflow-hidden rounded-[var(--r-frame)] border border-[var(--border)] bg-white">
                                <div className="aspect-[16/9] overflow-hidden"><img src={`/img/${p.img}-800.webp`} alt={p.alt} width="800" height="450" loading="lazy" className="h-full w-full object-cover" /></div>
                                <div className="flex-1 p-7 lg:p-9">
                                    <h3 className="mb-4 text-[1.4rem] font-[700] leading-[1.25] lg:text-[1.5rem]">{p.h}</h3>
                                    <Checks items={p.items} />
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5 · Section C: substrate selector as a numbered index, then systems */}
            <section className="dl-sec">
                <div className="shell">
                    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                        <div className="lg:col-span-5">
                            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
                                <p className="dl-eyebrow">Roof types we restore</p>
                                <h2 className="dl-h2">Every roof type fails differently</h2>
                                <p className="mt-5 max-w-[60ch] leading-[1.6] text-[var(--text-muted)]">
                                    Your existing roof decides the fix. Each roof type has its own weak spots, so each restoration starts with its own inspection and prep.
                                </p>
                                <Link href="/substrates/" className="dl-link mt-5">Not sure what your roof is made of? Compare roof types</Link>
                            </div>
                        </div>
                        <ol className="dl-linklist lg:col-span-7">
                            {SUBSTRATES.map((s, i) => (
                                <li key={s.slug}>
                                    <Link href={`/substrates/${s.slug}/`}>
                                        <span className="dl-linklist__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                                        <span className="dl-linklist__body">
                                            <span className="dl-linklist__title">{s.name}</span>
                                            <span className="dl-linklist__text">{s.problem}</span>
                                        </span>
                                        <ArrowRight size={18} className="dl-linklist__go" aria-hidden="true" />
                                    </Link>
                                </li>
                            ))}
                        </ol>
                    </div>

                    <div className="mt-20">
                        <SectionTitle tagline="Coating systems" title="Four coating systems, chosen after the inspection" minor />
                        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                            {SYSTEMS.map((s) => (
                                <Link key={s.slug} href={`/systems/${s.slug}/`} className="dl-card">
                                    <span className="dl-card__img"><img src={`/img/${s.image}-800.webp`} alt="" width="800" height="500" loading="lazy" /></span>
                                    <span className="dl-card__body">
                                        <span className="dl-card__code">{s.standard}</span>
                                        <h3>{s.name}</h3>
                                        <p>{s.card}</p>
                                        <span className="dl-card__more">See the system →</span>
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 6 · From the blog: the page's one dark band */}
            <section className="dl-sec dl-sec--slate dl-sec--compact" aria-labelledby="blog-heading">
                <div className="shell">
                    <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
                        <div>
                            <p className="dl-eyebrow">From the blog</p>
                            <h2 id="blog-heading" className="dl-h2">Guides for Illinois facility managers</h2>
                        </div>
                        <Link href="/blog/" className="dl-btn dl-btn--outline">All articles</Link>
                    </div>
                    <div className="grid gap-px overflow-hidden rounded-[var(--r-frame)] border border-white/12 bg-white/12 md:grid-cols-3">
                        {POSTS.slice(0, 3).map((p) => (
                            <Link key={p.slug} href={`/blog/${p.slug}/`} className="group flex flex-col bg-[var(--surface-dark)] transition-colors hover:bg-[var(--surface-dark-2)]">
                                <span className="block aspect-[16/10] overflow-hidden"><img src={`/img/${p.image}-800.webp`} alt="" width="800" height="500" loading="lazy" className="h-full w-full object-cover opacity-90" /></span>
                                <span className="flex flex-1 flex-col p-6 lg:p-7">
                                    <span className="text-[0.8125rem] font-[700] uppercase tracking-[0.12em] text-[var(--accent-bright)]">{p.topic} · {p.readMinutes} min read</span>
                                    <span className="mt-2 block text-[1.2rem] font-[700] leading-[1.3] text-white">{p.title}</span>
                                    <span className="mt-2 block text-[0.95rem] leading-[1.6] text-white/70">{p.excerpt}</span>
                                    <span className="mt-auto pt-5 text-[0.875rem] text-white/75"><time dateTime={p.date}>{formatDate(p.date)}</time></span>
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7 · What the audit checks, then the five-step process (full-width stepper) */}
            <section className="dl-sec">
                <div className="shell">
                    <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
                        <div className="lg:col-span-6">
                            <p className="dl-eyebrow">What we check</p>
                            <h2 className="dl-h2 dl-h2--minor">We diagnose before we prescribe</h2>
                            <ul className="dl-checks mt-7">
                                {AUDIT_CRITERIA.map((c) => <li key={c}><span>{c}</span></li>)}
                            </ul>
                            <Link href="/commercial-roof-inspection-protocol/" className="dl-link mt-5">See the full inspection process</Link>
                        </div>
                        <div className="lg:col-span-6">
                            <div className="aspect-[4/3] overflow-hidden rounded-[var(--r-frame)]">
                                <img src="/img/projects/p1-before-800.webp" alt="Flat roof beside a shingle roof with seams and edges sealed before coating" width="800" height="1067" loading="lazy" className="h-full w-full object-cover" />
                            </div>
                        </div>
                    </div>

                    <div className="mt-20">
                        <p className="dl-eyebrow">How it works</p>
                        <h2 className="dl-h2 dl-h2--minor mb-8">Five steps from inspection to handover</h2>
                        <ProtocolSteps steps={PROTOCOL} />
                    </div>
                </div>
            </section>

            {/* 8 · Section F: buyer questions */}
            <section className="dl-sec dl-sec--concrete">
                <div className="shell">
                    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                        <div className="lg:col-span-4">
                            <p className="dl-eyebrow">Common questions</p>
                            <h2 className="dl-h2 dl-h2--minor">Roof coating questions from Illinois facility managers</h2>
                        </div>
                        <div className="lg:col-span-8"><Faq items={HOME_FAQS} /></div>
                    </div>
                </div>
            </section>

            {/* 9 · Coverage + intake */}
            <section className="dl-sec">
                <div className="shell">
                    <div className="dl-split">
                        <div>
                            <p className="dl-eyebrow">Where we work</p>
                            <h2 className="dl-h2 dl-h2--minor">Chicagoland, the I-80/I-55 corridor, Rockford, Peoria and Central Illinois</h2>
                            <ol className="dl-linklist mt-8">
                                {LOCATIONS.map((l, i) => (
                                    <li key={l.slug}>
                                        <Link href={`/locations/${l.slug}/`}>
                                            <span className="dl-linklist__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                                            <span className="dl-linklist__body">
                                                <span className="dl-linklist__title">{l.name}</span>
                                                <span className="dl-linklist__text">{l.county} · {l.substrates}</span>
                                            </span>
                                            <ArrowRight size={18} className="dl-linklist__go" aria-hidden="true" />
                                        </Link>
                                    </li>
                                ))}
                            </ol>
                        </div>
                        <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
                            <IntakeForm heading="Book a roof audit" />
                        </div>
                    </div>
                </div>
            </section>

            {/* 10 · Final CTA */}
            <CtaBand />
        </>
    )
}

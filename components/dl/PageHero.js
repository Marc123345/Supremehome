import Link from "next/link"
import { Phone } from "lucide-react"
import { site } from "@/lib/site"
import CtaButton from "./CtaButton"

// Supremehome interior hero: full-bleed photo under a left-weighted slate scrim, breadcrumb,
// accent rule + eyebrow, Bebas headline, accent line along the bottom edge.
export default function PageHero({ crumbs = [], h1, sub, image = "chicago-skyline", eyebrow, cta = true }) {
    return (
        <section className="relative isolate overflow-hidden bg-[var(--surface-dark)]">
            {image && (
                <img src={`/img/${image}-1600.webp`} alt="" width="1600" height="900" fetchPriority="high" className="dl-kenburns absolute inset-0 -z-20 h-full w-full object-cover" />
            )}
            <div aria-hidden className="absolute inset-0 -z-10" style={{ background: "linear-gradient(90deg, rgba(15,23,42,0.94) 0%, rgba(15,23,42,0.84) 45%, rgba(15,23,42,0.5) 100%)" }} />

            <div className="shell relative py-16 lg:py-24">
                <nav aria-label="Breadcrumb">
                    <ol className="dl-crumbs">
                        <li><Link href="/">Home</Link></li>
                        {crumbs.map((c, i) => (
                            <li key={c.path}>{i === crumbs.length - 1 ? <span aria-current="page">{c.name}</span> : <Link href={c.path}>{c.name}</Link>}</li>
                        ))}
                    </ol>
                </nav>

                {eyebrow && (
                    <div className="mb-5 flex items-center gap-3">
                        <span className="h-[2px] w-10 shrink-0 bg-[var(--accent-bright)]" />
                        <span className="[font-size:var(--t-label)] font-[700] uppercase tracking-[0.2em] text-[var(--accent-bright)]">{eyebrow}</span>
                    </div>
                )}

                <h1 className="max-w-[22ch] font-display uppercase leading-[1.02] text-white [font-size:var(--t-h1)]">{h1}</h1>
                {sub && <p className="mt-6 max-w-[62ch] [font-size:var(--t-lead)] leading-[1.6] text-white/85">{sub}</p>}

                {cta && (
                    <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                        <CtaButton icon={false} />
                        <a href={site.phoneHref} className="inline-flex h-[52px] items-center gap-2 text-[0.9375rem] font-[700] text-white hover:text-white/80">
                            <Phone size={16} className="text-[var(--accent-bright)]" /> {site.phoneDisplay}
                        </a>
                    </div>
                )}
            </div>
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-[4px] bg-[var(--accent)]" />
        </section>
    )
}

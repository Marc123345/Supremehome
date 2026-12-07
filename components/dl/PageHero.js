import Link from "next/link"
import { site } from "@/lib/site"
import CtaButton from "./CtaButton"

// interior hero (Ridgeline): full-bleed photo darkening toward the foot, breadcrumb on top,
// headline and lead bottom-left, actions under them. `eyebrow` is accepted but not drawn
// (UI8 rules drop eyebrow labels).
export default function PageHero({ crumbs = [], h1, sub, image = "chicago-skyline", eyebrow, cta = true }) {
    return (
        <section className="relative isolate overflow-hidden bg-[var(--surface-dark)]">
            {image && (
                <img src={`/img/${image}-1600.webp`} alt="" width="1600" height="900" fetchPriority="high" className="dl-kenburns absolute inset-0 -z-20 h-full w-full object-cover" />
            )}
            <div aria-hidden className="absolute inset-0 -z-10" style={{ background: "linear-gradient(180deg, rgba(17,17,17,0.6) 0%, rgba(17,17,17,0.55) 35%, rgba(17,17,17,0.9) 100%)" }} />

            <div className="shell relative flex min-h-[460px] flex-col pb-12 pt-8 lg:min-h-[540px] lg:pb-16">
                <nav aria-label="Breadcrumb">
                    <ol className="dl-crumbs">
                        <li><Link href="/">Home</Link></li>
                        {crumbs.map((c, i) => (
                            <li key={c.path}>{i === crumbs.length - 1 ? <span aria-current="page">{c.name}</span> : <Link href={c.path}>{c.name}</Link>}</li>
                        ))}
                    </ol>
                </nav>

                <div className="mt-auto pt-16">
                    <h1 className="max-w-[20ch] font-display text-white [font-size:var(--t-h1)] [line-height:1.04]">{h1}</h1>
                    {sub && <p className="mt-6 max-w-[60ch] [font-size:var(--t-lead)] leading-[1.6] text-white/85">{sub}</p>}

                    {cta && (
                        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                            <CtaButton className="dl-btn dl-btn--white" />
                            <a href={site.phoneHref} className="dl-btn dl-btn--outline-light">Call {site.phoneDisplay}</a>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}

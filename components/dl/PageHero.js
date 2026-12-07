import Link from "next/link"
import CtaButton from "./CtaButton"

// Azzle Home 3 hero for inner pages: split headline / sub + pill CTAs, then a full-width rounded image.
export default function PageHero({ crumbs = [], h1, sub, image = "chicago-skyline", eyebrow, cta = true }) {
    return (
        <section className="dl-phero">
            <div className="global-container">
                <nav aria-label="Breadcrumb">
                    <ol className="dl-crumbs">
                        <li><Link href="/">Home</Link></li>
                        {crumbs.map((c, i) => (
                            <li key={c.path}>{i === crumbs.length - 1 ? <span aria-current="page">{c.name}</span> : <Link href={c.path}>{c.name}</Link>}</li>
                        ))}
                    </ol>
                </nav>
                <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.7fr)_1fr] lg:gap-14">
                    <div>
                        {eyebrow && <p className="dl-eyebrow">{eyebrow}</p>}
                        <h1>{h1}</h1>
                    </div>
                    <div className="flex flex-col gap-7">
                        {sub && <p className="dl-phero__sub m-0">{sub}</p>}
                        {cta && (
                            <div className="flex flex-wrap gap-3">
                                <CtaButton />
                                <Link href="/illinois-commercial-roof-cost-calculator/" className="dl-btn dl-btn--outline">Cap-Ex Calculator</Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            {image && (
                <div className="dl-hero__img">
                    <img src={`/img/${image}-1600.webp`} alt="" width="1600" height="560" className="max-h-[460px] object-cover" fetchPriority="high" />
                </div>
            )}
        </section>
    )
}

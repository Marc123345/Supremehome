import Link from "next/link"
import CtaButton from "./CtaButton"

// Inner-page header on the Topfloor page-header pattern: breadcrumb trail, H1, subhead.
export default function PageHero({ crumbs = [], h1, sub, image = "chicago-skyline", eyebrow, cta = true }) {
    return (
        <section className="dl-phero">
            <div className="dl-phero__bg" style={{ backgroundImage: `url(/assets/images/dl/${image}-1600.webp)` }} aria-hidden="true"></div>
            <div className="container">
                <div className="dl-phero__inner">
                    <nav aria-label="Breadcrumb">
                        <ol className="dl-crumbs">
                            <li><Link href="/">Home</Link></li>
                            {crumbs.map((c, i) => (
                                <li key={c.path}>{i === crumbs.length - 1 ? <span aria-current="page">{c.name}</span> : <Link href={c.path}>{c.name}</Link>}</li>
                            ))}
                        </ol>
                    </nav>
                    {eyebrow && <p className="dl-eyebrow">{eyebrow}</p>}
                    <h1>{h1}</h1>
                    {sub && <p className="dl-phero__sub">{sub}</p>}
                    {cta && (
                        <div className="dl-phero__ctas">
                            <CtaButton />
                            <Link href="/illinois-commercial-roof-cost-calculator/" className="dl-btn dl-btn--ghost">Launch Illinois Commercial Cap-Ex Calculator</Link>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}

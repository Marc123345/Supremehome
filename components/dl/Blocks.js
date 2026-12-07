import Link from "next/link"

// Process spine (Supremehome "From assessment to closeout").
export function ProtocolSteps({ steps }) {
    return (
        <ol className="dl-spine">
            {steps.map((s, i) => (
                <li key={s.phase}>
                    <span className="dl-spine__n" aria-hidden="true">{i + 1}</span>
                    <div className="pt-0.5">
                        <span className="dl-spine__phase">{s.phase} · {s.name}</span>
                        <h3>{s.title}</h3>
                        <p>{s.text}</p>
                        <ul className="dl-tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                    </div>
                </li>
            ))}
        </ol>
    )
}

// Numbered index (Supremehome CapabilityIndex). items: [title, text]
export function Checks({ items }) {
    return (
        <ol className="dl-index">
            {items.map(([t, d], i) => (
                <li key={t}>
                    <span className="dl-index__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                        <h3>{t}</h3>
                        <p>{d}</p>
                    </div>
                </li>
            ))}
        </ol>
    )
}

// Plain dash list (Supremehome assessment criteria). items: ReactNode[]
export function Dashes({ items }) {
    return <ul className="dl-checks">{items.map((it, i) => <li key={i}><span>{it}</span></li>)}</ul>
}

// Bordered panels (Supremehome SolutionPair). items: [{ href, code, title, text, image, more }]
export function LinkCards({ items }) {
    return (
        <div className="dl-grid">
            {items.map((it) => (
                <Link key={it.href} href={it.href} className="dl-card">
                    {it.image && (
                        <span className="dl-card__img"><img src={`/img/${it.image}-800.webp`} alt="" loading="lazy" width="800" height="500" /></span>
                    )}
                    <span className="dl-card__body">
                        {it.code && <span className="dl-card__code">{it.code}</span>}
                        <h3>{it.title}</h3>
                        {it.text && <p>{it.text}</p>}
                        <span className="dl-card__more">{it.more || "Read more"} →</span>
                    </span>
                </Link>
            ))}
        </div>
    )
}

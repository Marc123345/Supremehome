import Link from "next/link"

// Process spine ("From assessment to closeout").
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

// Numbered index as an accordion: titles always visible, detail one click away.
// Native <details>, so it works without JS and the text stays in the HTML. First item open.
// items: [title, text]
export function Checks({ items, openFirst = true }) {
    return (
        <ol className="dl-index">
            {items.map(([t, d], i) => (
                <li key={t}>
                    <details open={openFirst && i === 0}>
                        <summary>
                            <span className="dl-index__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                            <h3>{t}</h3>
                            <span className="dl-index__icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14"><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>
                            </span>
                        </summary>
                        <p>{d}</p>
                    </details>
                </li>
            ))}
        </ol>
    )
}

// Long prose: first paragraph visible, the rest behind "Keep reading".
export function MoreText({ paras, className = "" }) {
    if (!paras?.length) return null
    const [first, ...rest] = paras
    return (
        <div className={className}>
            <p>{first}</p>
            {rest.length > 0 && (
                <details className="dl-more">
                    <summary><span className="dl-more__open">Keep reading</span><span className="dl-more__close">Show less</span></summary>
                    {rest.map((p, i) => <p key={i}>{p}</p>)}
                </details>
            )}
        </div>
    )
}

// Plain dash list (assessment criteria). items: ReactNode[]
export function Dashes({ items }) {
    return <ul className="dl-checks">{items.map((it, i) => <li key={i}><span>{it}</span></li>)}</ul>
}

// Bordered panels (SolutionPair). items: [{ href, code, title, text, image, more }]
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

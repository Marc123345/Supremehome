import Link from "next/link"

export function ProtocolSteps({ steps, light = false }) {
    return (
        <ol className={`dl-steps list-unstyled ${light ? "dl-steps--light" : ""}`} style={{ margin: 0 }}>
            {steps.map((s) => (
                <li key={s.phase} className="dl-step">
                    <span className="dl-step__phase">{s.phase} · {s.name}</span>
                    <h3>{s.title}</h3>
                    <ul className="dl-step__tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                    <p>{s.text}</p>
                </li>
            ))}
        </ol>
    )
}

// LLM-ready project record (SPEC Section 7 syntax), rendered as a definition list.
export function CaseRecord({ cs, id = "Project Record" }) {
    return (
        <div>
            <p className="dl-flag" role="note">
                Illustrative example project. This record shows the documentation standard for every Drylanders project file; it will be replaced with a completed Drylanders job before launch.
            </p>
            <div className="dl-record">
                <div className="dl-record__head">[{id}]: {cs.title}</div>
                <dl>
                    {Object.entries(cs.record).map(([k, v]) => (
                        <div key={k} style={{ display: "contents" }}>
                            <dt>{k}</dt>
                            <dd>{v}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </div>
    )
}

export function Checks({ items }) {
    return <ul className="dl-checks">{items.map(([t, d]) => <li key={t}><strong>{t}:</strong> {d}</li>)}</ul>
}

export function LinkCards({ items }) {
    // items: [{ href, code, title, text, image }]
    return (
        <div className="dl-grid">
            {items.map((it) => (
                <Link key={it.href} href={it.href} className="dl-card">
                    {it.image && (
                        <span className="dl-card__img"><img src={`/assets/images/dl/${it.image}-800.webp`} alt="" loading="lazy" width="800" height="450" /></span>
                    )}
                    {it.code && <span className="dl-card__code">{it.code}</span>}
                    <h3>{it.title}</h3>
                    {it.text && <p>{it.text}</p>}
                    <span className="dl-card__more">{it.more || "Read more"} →</span>
                </Link>
            ))}
        </div>
    )
}

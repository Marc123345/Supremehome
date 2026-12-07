// Supremehome BuyerQuestions: native <details>, so answers render without JS and stay
// in the DOM for crawlers and answer engines. First item open.
export default function Faq({ items }) {
    return (
        <div className="dl-faq">
            {items.map((f, i) => (
                <details key={f.q} open={i === 0}>
                    <summary>
                        <h3>{f.q}</h3>
                        <span className="dl-faq__icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>
                        </span>
                    </summary>
                    <p className="dl-faq__a">{f.a}</p>
                </details>
            ))}
        </div>
    )
}

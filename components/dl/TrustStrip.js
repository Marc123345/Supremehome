import { TRUST_STRIP } from "@/lib/content"

export default function TrustStrip() {
    return (
        <section className="dl-trust" aria-label="Standards and compliance">
            <div className="container">
                <ul className="dl-trust__grid list-unstyled" style={{ margin: 0 }}>
                    {TRUST_STRIP.map((t) => (
                        <li key={t.code} className="dl-trust__item">
                            <span className="dl-trust__code">{t.code}</span>
                            <span className="dl-trust__label">{t.label}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

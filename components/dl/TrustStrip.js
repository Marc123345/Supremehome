import { TRUST_STRIP } from "@/lib/content"

export default function TrustStrip() {
    return (
        <section className="bg-sand py-10" aria-label="Standards and compliance">
            <div className="global-container">
                <ul className="dl-trust__grid">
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

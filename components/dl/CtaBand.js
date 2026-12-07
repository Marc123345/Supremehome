import Link from "next/link"
import CtaButton from "./CtaButton"
import { site } from "@/lib/site"

export default function CtaBand({ title = "Get a documented roof condition audit before you budget a tear-off.", text = "Infrared moisture survey, core cuts, substrate diagnosis and a written restoration vs. replacement comparison for your facility." }) {
    return (
        <section className="dl-cta">
            <div className="container">
                <div className="dl-cta__row">
                    <div style={{ maxWidth: 720 }}>
                        <h2>{title}</h2>
                        <p style={{ margin: 0 }}>{text}</p>
                    </div>
                    <div className="dl-cta__btns">
                        <CtaButton />
                        <a href={site.phoneHref} className="dl-btn dl-btn--ghost">Call {site.phoneDisplay}</a>
                    </div>
                </div>
            </div>
        </section>
    )
}

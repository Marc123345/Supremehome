import CtaButton from "./CtaButton"
import { site } from "@/lib/site"

// Azzle Home 3 colour block CTA (the violet testimonial panel), in safety amber.
export default function CtaBand({ title = "Get a documented roof condition audit before you budget a tear-off.", text = "Infrared moisture survey, core cuts, substrate diagnosis and a written restoration vs. replacement comparison for your facility." }) {
    return (
        <section className="dl-cta">
            <div className="global-container">
                <div className="rounded-[20px] bg-amber px-6 py-12 md:px-12 lg:px-16 lg:py-16">
                    <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
                        <div>
                            <h2 className="font-display text-[32px] font-medium leading-[1.08] text-slate md:text-[44px] xl:text-[52px]">{title}</h2>
                            <p className="mb-0 mt-5 text-lg leading-[1.5] text-slate">{text}</p>
                        </div>
                        <div className="flex flex-wrap gap-3 lg:justify-end">
                            <CtaButton className="dl-btn dl-btn--dark" />
                            <a href={site.phoneHref} className="dl-btn dl-btn--outline">Call {site.phoneDisplay}</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

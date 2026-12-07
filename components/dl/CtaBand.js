import CtaButton from "./CtaButton"
import { site } from "@/lib/site"

// Supremehome FinalCta: the one full-accent band on a page.
export default function CtaBand({ title = "Get a documented roof condition audit before you budget a tear-off.", text = "Infrared moisture survey, core cuts, substrate diagnosis and a written restoration vs. replacement comparison for your facility." }) {
    return (
        <section className="bg-[var(--accent)] py-12 text-white lg:py-14">
            <div className="shell">
                <div className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-16">
                    <div className="lg:col-span-7">
                        <h2 className="font-display uppercase leading-[1.06] [font-size:var(--t-h2-minor)]">{title}</h2>
                        <p className="mt-4 max-w-[68ch] leading-[1.6] text-white">{text}</p>
                    </div>
                    <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                        <CtaButton className="dl-btn dl-btn--white w-full lg:w-auto" icon={false} />
                        <a href={site.phoneHref} className="dl-btn dl-btn--outline-light w-full lg:w-auto">Call {site.phoneDisplay}</a>
                    </div>
                </div>
            </div>
        </section>
    )
}

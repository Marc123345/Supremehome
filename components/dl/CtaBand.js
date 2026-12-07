import CtaButton from "./CtaButton"
import { site } from "@/lib/site"

// FinalCta (Ridgeline): the grey closing band (the footer below is the dark block), headline left, two actions right.
export default function CtaBand({ title = "Know what your roof needs before you budget a tear-off.", text = "We scan for hidden moisture, take core samples and give you a written comparison of restoring vs. replacing your roof." }) {
    return (
        <section className="border-t border-[var(--border)] bg-[var(--canvas)] py-16 text-[var(--ink)] lg:py-24">
            <div className="shell">
                <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
                    <div className="lg:col-span-7">
                        <h2 className="font-display [line-height:1.08] [font-size:var(--t-h2)]">{title}</h2>
                        <p className="mt-5 max-w-[60ch] [font-size:var(--t-lead)] leading-[1.6] text-[var(--text-muted)]">{text}</p>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
                        <a href={site.phoneHref} className="dl-btn dl-btn--outline">Call {site.phoneDisplay}</a>
                        <CtaButton className="dl-btn dl-btn--amber" />
                    </div>
                </div>
            </div>
        </section>
    )
}

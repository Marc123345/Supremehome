'use client'
import { useId, useState } from "react"
import { Building2, Recycle, ReceiptText, Timer, RefreshCw, Check, ArrowRight } from "lucide-react"
import Link from "next/link"
import { COST_BANDS, COMPARE_FACTORS, COMPARE_CHIPS, CPA_DISCLAIMER } from "@/lib/content"

// Visual replacement for the restoration vs tear-off table:
//  1. Cost bands on a shared $/sq ft scale + roof-size slider with live totals
//  2. Versus cards, one per factor
//  3. A visible "how these figures work" panel (disclosures stay conspicuous, not hidden)
const ICONS = { building: Building2, recycle: Recycle, receipt: ReceiptText, timer: Timer, refresh: RefreshCw }
const { restoration: R, tearOff: T, scaleMax } = COST_BANDS
const pct = (v) => `${(v / scaleMax) * 100}%`
const money = (n) => n >= 1e6 ? `$${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1)}M` : `$${Math.round(n / 1000).toLocaleString("en-US")}K`

export default function CapexCompare({ defaultSize = 50000 }) {
    const [size, setSize] = useState(defaultSize)
    const id = useId()
    const rMid = ((R.low + R.high) / 2) * size
    const tMid = ((T.low + T.high) / 2) * size
    const lessPct = Math.round((1 - rMid / tMid) * 100)

    return (
        <div className="dl-cx">
            <ul className="dl-cx__chips" aria-label="Restoration at a glance">
                {COMPARE_CHIPS.map((c) => <li key={c}><Check size={15} strokeWidth={3} aria-hidden="true" />{c}</li>)}
            </ul>

            {/* 1 · Cost bands */}
            <div className="dl-cost" data-reveal>
                <div className="dl-cost__head">
                    <div>
                        <p className="dl-cost__kicker">Installed cost per sq. ft.</p>
                        <p className="dl-cost__title">Same roof, very different prices</p>
                    </div>
                    <div className="dl-cost__size">
                        <label htmlFor={id}>Roof size <output htmlFor={id}>{size.toLocaleString("en-US")} sq. ft.</output></label>
                        <input id={id} type="range" min={5000} max={500000} step={5000} value={size} onChange={(e) => setSize(Number(e.target.value))} className="dl-range" />
                    </div>
                </div>

                <div className="dl-cost__rows">
                    {[["Fluid-applied restoration", R, "is-r"], ["Tear-off & replacement", T, "is-t"]].map(([label, b, cls]) => (
                        <div key={label} className={`dl-cost__row ${cls}`}>
                            <div className="dl-cost__label">
                                <span>{label}</span>
                                <strong>${b.low.toFixed(2)} – ${b.high.toFixed(2)}{cls === "is-t" ? "+" : ""}<small> / sq. ft.</small></strong>
                            </div>
                            <div className="dl-cost__track" aria-hidden="true">
                                <span className="dl-cost__band" style={{ left: pct(b.low), width: `calc(${pct(b.high - b.low)})` }} />
                                {cls === "is-t" && <span className="dl-cost__plus" style={{ left: pct(b.high), width: pct(scaleMax - b.high) }} />}
                            </div>
                            <div className="dl-cost__total">
                                <span>Est. total</span>
                                <strong>{money(b.low * size)} – {money(b.high * size)}{cls === "is-t" ? "+" : ""}</strong>
                            </div>
                        </div>
                    ))}
                    <div className="dl-cost__scale" aria-hidden="true">
                        {[0, 3, 6, 9, 12, 15, 18].map((v) => <span key={v} style={{ left: pct(v) }}>${v}</span>)}
                    </div>
                </div>

                <div className="dl-cost__result" aria-live="polite">
                    <p>
                        At the midpoint of each range, restoring a <strong>{size.toLocaleString("en-US")} sq. ft.</strong> roof comes in about{" "}
                        <strong className="dl-cost__big">{money(tMid - rMid)} lower</strong>, roughly <strong>{lessPct}% less</strong> than tearing it off.
                    </p>
                    <Link href="/illinois-commercial-roof-cost-calculator/" className="dl-link">Estimate your roof <ArrowRight size={15} aria-hidden="true" /></Link>
                </div>
            </div>

            {/* 2 · Versus cards */}
            <div className="dl-vs">
                {COMPARE_FACTORS.map((f) => {
                    const Icon = ICONS[f.icon]
                    return (
                        <article key={f.name} className="dl-vs__card" data-reveal>
                            <h3 className="dl-vs__name"><span className="dl-vs__icon"><Icon size={20} aria-hidden="true" /></span>{f.name}</h3>
                            <div className="dl-vs__side is-r"><span className="dl-vs__tag">Restoration</span><p>{f.a}</p></div>
                            <div className="dl-vs__side is-t"><span className="dl-vs__tag">Tear-off</span><p>{f.b}</p></div>
                        </article>
                    )
                })}
                <Link href="/illinois-commercial-roof-cost-calculator/" className="dl-vs__card dl-vs__cta" data-reveal>
                    <span className="dl-vs__cta-k">Cost calculator</span>
                    <span className="dl-vs__cta-h">See the numbers for your roof</span>
                    <span className="dl-vs__cta-p">Enter your roof size, type and location. It takes about a minute.</span>
                    <span className="dl-vs__cta-go">Open the calculator <ArrowRight size={16} aria-hidden="true" /></span>
                </Link>
            </div>

            {/* 3 · Disclosures */}
            <div id="offer-basis" className="dl-cx__notes scroll-mt-28">
                <p className="dl-cx__notes-h">How these figures work</p>
                <p>Savings figures, including &quot;typically 50–75% less&quot;, are based on typical Illinois installed costs of ${R.low.toFixed(2)}–${R.high.toFixed(2)} per sq. ft. for restoration versus ${T.low.toFixed(2)}–${T.high.toFixed(2)}+ per sq. ft. for tear-off and replacement on comparable roofs. Totals above multiply those ranges by the roof size you choose. They are planning estimates, not quotes. Not every roof qualifies for restoration; eligibility, scope and price are confirmed after an on-site assessment, and your cost may differ.</p>
                <p>*{CPA_DISCLAIMER}</p>
            </div>
        </div>
    )
}

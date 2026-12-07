'use client'
import { useMemo, useState } from "react"
import { calculateRoofArbitrage, usd, SUBSTRATE_OPTIONS, PONDING_OPTIONS, WARRANTY_OPTIONS, REGION_OPTIONS } from "@/lib/calc"
import CtaButton from "./CtaButton"

const MIN = 5000, MAX = 500000

function Choices({ legend, name, options, value, onChange }) {
    return (
        <fieldset className="dl-field">
            <legend className="dl-legend">{legend}</legend>
            <div className="dl-choices" role="radiogroup" aria-label={legend}>
                {options.map((o) => (
                    <button key={o.value} type="button" role="radio" aria-checked={value === o.value} className="dl-choice" onClick={() => onChange(o.value)} name={name}>
                        {o.label}
                        {o.hint && <small>{o.hint}</small>}
                    </button>
                ))}
            </div>
        </fieldset>
    )
}

export default function Calculator() {
    const [sq, setSq] = useState(35000)
    const [sqText, setSqText] = useState("35,000")
    const [substrate, setSubstrate] = useState("epdm")
    const [ponding, setPonding] = useState("minimal")
    const [warranty, setWarranty] = useState(15)
    const [region, setRegion] = useState("cook")

    const r = useMemo(() => calculateRoofArbitrage({ squareFootage: sq, substrate, ponding, warranty, region }), [sq, substrate, ponding, warranty, region])

    const fromText = (t) => {
        setSqText(t)
        const n = parseInt(t.replace(/\D/g, ""), 10)
        if (!isNaN(n)) setSq(Math.min(MAX, Math.max(MIN, n)))
    }
    const fromRange = (n) => { setSq(n); setSqText(n.toLocaleString("en-US")) }

    return (
        <div className="dl-calc">
            <div className="dl-calc__inputs">
                <div className="dl-field">
                    <label className="dl-legend" htmlFor="sq-text">Commercial Roof Footprint (sq. ft.)</label>
                    <div className="dl-sqft">
                        <input id="sq-text" className="dl-input mono" inputMode="numeric" value={sqText} onChange={(e) => fromText(e.target.value)} onBlur={() => setSqText(sq.toLocaleString("en-US"))} style={{ maxWidth: 180 }} />
                        <span style={{ fontSize: 14, color: "#475569" }}>Range 5,000 – 500,000</span>
                    </div>
                    <input type="range" className="dl-range" min={MIN} max={MAX} step={1000} value={sq} onChange={(e) => fromRange(+e.target.value)} aria-label="Roof footprint slider" />
                </div>
                <Choices legend="Existing Substrate Type" name="substrate" options={SUBSTRATE_OPTIONS} value={substrate} onChange={setSubstrate} />
                <Choices legend="Ponding Water / Condition Assessment" name="ponding" options={PONDING_OPTIONS} value={ponding} onChange={setPonding} />
                <Choices legend="Target Service Life Specification" name="warranty" options={WARRANTY_OPTIONS} value={warranty} onChange={setWarranty} />
                <div className="dl-field" style={{ marginBottom: 0 }}>
                    <label className="dl-legend" htmlFor="region">Regional Facility Location</label>
                    <select id="region" className="dl-select" value={region} onChange={(e) => setRegion(e.target.value)}>
                        {REGION_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                </div>
            </div>

            <div className="dl-calc__out" aria-live="polite">
                <div className="dl-out__label">Estimated Restoration Investment Range</div>
                <div className="dl-out__val dl-out__val--amber">{usd(r.restorationRange[0])} – {usd(r.restorationRange[1])}</div>
                <div className="dl-out__label">Projected Tear-Off &amp; Replacement Cost</div>
                <div className="dl-out__val">{usd(r.tearOffRange[0])} – {usd(r.tearOffRange[1])}</div>
                <div className="dl-out__row">
                    <div className="dl-out__label">Estimated Cost Difference</div>
                    <div className="dl-out__val">{r.capitalAvoidancePercent}% <span style={{ fontSize: 14, color: "#94A3B8", fontWeight: 400 }}>lower than the tear-off estimate</span></div>
                </div>
                <div className="dl-out__row">
                    <div className="dl-out__label">Estimated Waste Kept Out of Landfill</div>
                    <div className="dl-out__val">{r.tonsDiverted.toLocaleString("en-US")} tons <span style={{ fontSize: 14, color: "#94A3B8", fontWeight: 400 }}>of solid C&amp;D waste</span></div>
                </div>
                <p style={{ fontSize: 13, lineHeight: 1.65, color: "#94A3B8", margin: "0 0 20px" }}>
                    Rough planning estimates based on typical Illinois ranges, not a quote, offer or guarantee of cost or savings. Actual pricing depends on the on-site survey, core cuts, detailing and the final specification. Tax treatment is for your CPA to confirm.
                </p>
                <CtaButton className="dl-btn dl-btn--amber">Validate With an On-Site Audit</CtaButton>
            </div>
        </div>
    )
}

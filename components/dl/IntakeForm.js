'use client'
import { useEffect, useRef, useState } from "react"
import { site } from "@/lib/site"

// SPEC: two-step low-friction commercial intake.
export const FOOTPRINTS = ["<20k sq. ft.", "20k-50k sq. ft.", "50k-100k sq. ft.", "100k-250k sq. ft.", "250k+ sq. ft."]
export const SUBSTRATE_CHOICES = ["EPDM Rubber", "Standing-Seam Metal", "TPO/PVC Single-Ply", "Built-Up / Modified Bitumen", "Poured Concrete / Other", "Unknown / Multi-Substrate"]
const FREE_MAIL = /@(gmail|yahoo|hotmail|outlook|aol|icloud|live|msn|comcast|att|sbcglobal)\./i

export default function IntakeForm({ titleId = "intake-form-title", autoFocus = false, heading = "Request a Commercial Site Audit" }) {
    const [step, setStep] = useState(1)
    const [v, setV] = useState({ name: "", email: "", phone: "", city: "", zip: "", footprint: "", substrate: "" })
    const [err, setErr] = useState({})
    const [status, setStatus] = useState("idle")
    const first = useRef(null)
    useEffect(() => { if (autoFocus) first.current?.focus() }, [autoFocus])

    const set = (k) => (e) => setV({ ...v, [k]: e.target.value })
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)
    const phoneOk = v.phone.replace(/\D/g, "").length >= 10

    const next = (e) => {
        e.preventDefault()
        const x = {}
        if (v.name.trim().length < 2) x.name = "Enter your name."
        if (!emailOk) x.email = "Enter a valid work email."
        if (!phoneOk) x.phone = "Enter a 10-digit phone number."
        setErr(x)
        if (!Object.keys(x).length) setStep(2)
    }

    const submit = async (e) => {
        e.preventDefault()
        const x = {}
        if (v.city.trim().length < 2) x.city = "Enter the facility city."
        if (!/^\d{5}$/.test(v.zip.trim())) x.zip = "Enter a 5-digit ZIP code."
        if (!v.footprint) x.footprint = "Choose a roof footprint."
        if (!v.substrate) x.substrate = "Choose a substrate."
        setErr(x)
        if (Object.keys(x).length) return
        setStatus("sending")
        try {
            if (!site.jotformId) throw new Error("no form")
            const f = site.jotformFields
            const body = new URLSearchParams({
                formID: site.jotformId,
                [f.first]: v.name.trim().split(/\s+/)[0], [f.last]: v.name.trim().split(/\s+/).slice(1).join(" "), [f.email]: v.email, [f.phone]: v.phone,
                [f.city]: v.city, [f.zip]: v.zip, [f.footprint]: v.footprint, [f.substrate]: v.substrate,
                [f.page]: typeof window !== "undefined" ? window.location.pathname : "",
            })
            await fetch(`https://submit.jotform.com/submit/${site.jotformId}/`, { method: "POST", mode: "no-cors", body })
            setStatus("done")
        } catch {
            setStatus("error")
        }
    }

    if (status === "done") {
        return (
            <div className="dl-form" role="status">
                <h2 id={titleId}>Audit request received</h2>
                <p>Thank you, {v.name.split(" ")[0]}. Our commercial team will be in touch to discuss the next step. For an active leak, call us now.</p>
                <a className="dl-btn dl-btn--amber" href={site.phoneHref}>Call {site.phoneDisplay}</a>
            </div>
        )
    }

    return (
        <form className="dl-form" onSubmit={step === 1 ? next : submit} noValidate>
            <h2 id={titleId}>{heading}</h2>
            <p style={{ fontSize: 15, margin: "0 0 18px" }}>Two short steps. A commercial estimator reviews every request.</p>
            <div className="dl-form__steps" aria-hidden="true">
                <span className={step >= 1 ? "is-on" : ""}>01 Contact Scope</span>
                <span className={step === 2 ? "is-on" : ""}>02 Facility Scope</span>
            </div>
            <p className="sr-only" aria-live="polite">Step {step} of 2</p>

            {step === 1 ? (
                <>
                    <div className="dl-row">
                        <label htmlFor="f-name">Professional Name</label>
                        <input ref={first} id="f-name" className="dl-input" autoComplete="name" value={v.name} onChange={set("name")} aria-invalid={!!err.name} />
                        {err.name && <div className="dl-form__err">{err.name}</div>}
                    </div>
                    <div className="dl-row">
                        <label htmlFor="f-email">Work Email</label>
                        <input id="f-email" type="email" className="dl-input" autoComplete="email" placeholder="you@company.com" value={v.email} onChange={set("email")} aria-invalid={!!err.email} />
                        {err.email && <div className="dl-form__err">{err.email}</div>}
                        {!err.email && emailOk && FREE_MAIL.test(v.email) && (
                            <div className="dl-form__note" style={{ marginTop: 6 }}>A company email (@company.com) helps us verify the facility faster. You can still continue.</div>
                        )}
                    </div>
                    <div className="dl-row">
                        <label htmlFor="f-phone">Direct Phone Number</label>
                        <input id="f-phone" type="tel" className="dl-input mono" autoComplete="tel" value={v.phone} onChange={set("phone")} aria-invalid={!!err.phone} />
                        {err.phone && <div className="dl-form__err">{err.phone}</div>}
                    </div>
                    <div className="dl-form__actions">
                        <button type="submit" className="dl-btn dl-btn--amber">Continue to Facility Scope</button>
                    </div>
                </>
            ) : (
                <>
                    <div className="grid gap-x-4 sm:grid-cols-[2fr_1fr]">
                        <div className="dl-row">
                            <label htmlFor="f-city">Facility City</label>
                            <input id="f-city" className="dl-input" autoComplete="address-level2" value={v.city} onChange={set("city")} aria-invalid={!!err.city} />
                            {err.city && <div className="dl-form__err">{err.city}</div>}
                        </div>
                        <div className="dl-row">
                            <label htmlFor="f-zip">ZIP Code</label>
                            <input id="f-zip" inputMode="numeric" className="dl-input mono" autoComplete="postal-code" maxLength={5} value={v.zip} onChange={set("zip")} aria-invalid={!!err.zip} />
                            {err.zip && <div className="dl-form__err">{err.zip}</div>}
                        </div>
                    </div>
                    <div className="dl-row">
                        <label htmlFor="f-foot">Estimated Roof Footprint</label>
                        <select id="f-foot" className="dl-select" value={v.footprint} onChange={set("footprint")} aria-invalid={!!err.footprint}>
                            <option value="">Select footprint</option>
                            {FOOTPRINTS.map((o) => <option key={o}>{o}</option>)}
                        </select>
                        {err.footprint && <div className="dl-form__err">{err.footprint}</div>}
                    </div>
                    <div className="dl-row">
                        <label htmlFor="f-sub">Primary Substrate</label>
                        <select id="f-sub" className="dl-select" value={v.substrate} onChange={set("substrate")} aria-invalid={!!err.substrate}>
                            <option value="">Select substrate</option>
                            {SUBSTRATE_CHOICES.map((o) => <option key={o}>{o}</option>)}
                        </select>
                        {err.substrate && <div className="dl-form__err">{err.substrate}</div>}
                    </div>
                    <div className="dl-form__actions">
                        <button type="button" className="dl-btn dl-btn--outline" onClick={() => setStep(1)}>Back</button>
                        <button type="submit" className="dl-btn dl-btn--amber" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Request Commercial Site Audit"}</button>
                    </div>
                    {status === "error" && (
                        <div className="dl-form__err" role="alert">The form could not be sent. Please call {site.phoneDisplay} or email {site.email}.</div>
                    )}
                </>
            )}
            <p className="dl-form__note">By submitting, you agree that Drylanders may contact you by phone or email about this request. See our <a href="/privacy/">Privacy Policy</a> and <a href="/terms/">Terms of Use</a>.</p>
            <p className="dl-form__note">Prefer to talk now? Call <a href={site.phoneHref}>{site.phoneDisplay}</a>.</p>
        </form>
    )
}

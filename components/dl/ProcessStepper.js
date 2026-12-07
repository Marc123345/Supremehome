'use client'
import { useId, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, Check } from "lucide-react"

// Five-step process as a stepper: a progress rail of step buttons, one step's detail at a time.
// All panels are rendered (inactive ones `hidden`) so the text stays in the HTML.
// Keyboard: arrow keys / Home / End on the rail (WAI-ARIA tabs pattern).
export default function ProcessStepper({ steps }) {
    const [active, setActive] = useState(0)
    const base = useId()
    const tabs = useRef([])
    const go = (i, focus = false) => {
        const n = Math.max(0, Math.min(steps.length - 1, i))
        setActive(n)
        if (focus) tabs.current[n]?.focus()
    }
    const onKey = (e) => {
        const k = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: steps.length - 1 }[e.key]
        if (k !== undefined) { e.preventDefault(); go(k, true) }
    }
    const pct = (active / (steps.length - 1)) * 100

    return (
        <div className="dl-proc">
            <div className="dl-proc__rail" style={{ "--p": `${pct}%` }}>
                <span className="dl-proc__track" aria-hidden="true"><span className="dl-proc__fill" /></span>
                <div role="tablist" aria-label="Restoration steps" className="dl-proc__tabs" onKeyDown={onKey}>
                    {steps.map((s, i) => (
                        <button key={s.phase} ref={(el) => (tabs.current[i] = el)} type="button" role="tab"
                            id={`${base}-t${i}`} aria-controls={`${base}-p${i}`} aria-selected={i === active} tabIndex={i === active ? 0 : -1}
                            onClick={() => go(i)} className={`dl-proc__tab ${i < active ? "is-done" : ""}`}>
                            <span className="dl-proc__dot" aria-hidden="true">{i < active ? <Check size={16} strokeWidth={3} /> : i + 1}</span>
                            <span className="dl-proc__name">{s.name}</span>
                        </button>
                    ))}
                </div>
            </div>

            {steps.map((s, i) => (
                <div key={s.phase} role="tabpanel" id={`${base}-p${i}`} aria-labelledby={`${base}-t${i}`} hidden={i !== active} className="dl-proc__panel">
                    <figure className="dl-proc__media">
                        <img src={`/img/${s.image}-1600.webp`} srcSet={`/img/${s.image}-800.webp 800w, /img/${s.image}-1600.webp 1600w`}
                            sizes="(min-width: 1024px) 45vw, 100vw" alt={s.alt} width="800" height="600" loading="lazy" />
                        <figcaption className="dl-proc__badge"><span>{String(i + 1).padStart(2, "0")}</span>Step {i + 1} of {steps.length}</figcaption>
                    </figure>
                    <div className="dl-proc__body">
                        <p className="dl-proc__kicker">{s.phase} · {s.name}</p>
                        <h3 className="dl-proc__title">{s.title}</h3>
                        <p className="dl-proc__text">{s.text}</p>
                        <ul className="dl-proc__incl" aria-label="Included in this step">
                            {s.tags.map((t) => <li key={t}><Check size={15} strokeWidth={3} aria-hidden="true" />{t}</li>)}
                        </ul>
                        <div className="dl-proc__nav">
                            {i > 0 && <button type="button" className="dl-proc__btn is-ghost" onClick={() => go(i - 1, true)}><ArrowLeft size={16} aria-hidden="true" />Back</button>}
                            {i < steps.length - 1
                                ? <button type="button" className="dl-proc__btn" onClick={() => go(i + 1, true)}>Next: {steps[i + 1].name}<ArrowRight size={16} aria-hidden="true" /></button>
                                : <button type="button" className="dl-proc__btn is-ghost" onClick={() => go(0, true)}>Start again</button>}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

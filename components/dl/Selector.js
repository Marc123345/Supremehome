'use client'
import { useId, useRef, useState } from "react"

// Tabbed selector: one item's detail at a time instead of a wide table.
// All panels stay in the HTML (inactive ones are `hidden`) so content is still crawlable.
// Keyboard: arrow keys / Home / End move between tabs (WAI-ARIA tabs pattern).
export default function Selector({ label, items }) {
    const [active, setActive] = useState(0)
    const base = useId()
    const tabs = useRef([])
    const move = (i) => { const n = (i + items.length) % items.length; setActive(n); tabs.current[n]?.focus() }
    const onKey = (e) => {
        const k = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: items.length - 1 }[e.key]
        if (k !== undefined) { e.preventDefault(); move(k) }
    }
    return (
        <div className="dl-sel">
            <div role="tablist" aria-label={label} aria-orientation="vertical" className="dl-sel__tabs" onKeyDown={onKey}>
                {items.map((it, i) => (
                    <button key={it.id} ref={(el) => (tabs.current[i] = el)} type="button" role="tab" id={`${base}-t${i}`} aria-controls={`${base}-p${i}`}
                        aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)} className="dl-sel__tab">
                        <span className="dl-sel__tab-label">{it.label}</span>
                        {it.sub && <span className="dl-sel__tab-sub">{it.sub}</span>}
                    </button>
                ))}
            </div>
            {items.map((it, i) => (
                <div key={it.id} role="tabpanel" id={`${base}-p${i}`} aria-labelledby={`${base}-t${i}`} hidden={i !== active} className="dl-sel__panel" tabIndex={0}>
                    {it.body}
                </div>
            ))}
        </div>
    )
}

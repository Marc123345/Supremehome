'use client'
import { useState } from "react"

// Topfloor accordion behaviour, styled for dense Q&A. Answers stay in the DOM for crawlers.
export default function Faq({ items, light = false }) {
    const [open, setOpen] = useState(0)
    return (
        <div className="dl-faq">
            {items.map((f, i) => (
                <div key={f.q} className={`dl-faq__item ${open === i ? "is-open" : ""}`}>
                    <h3 style={{ margin: 0 }}>
                        <button type="button" className="dl-faq__q" aria-expanded={open === i} aria-controls={`faq-a-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>{f.q}</button>
                    </h3>
                    <div id={`faq-a-${i}`} className="dl-faq__a" hidden={open !== i} style={light ? { color: "#CBD5E1" } : undefined}>{f.a}</div>
                </div>
            ))}
        </div>
    )
}

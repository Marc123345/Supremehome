'use client'
import { useId, useState } from "react"

// Drag (or arrow-key) comparison slider. The native range input carries keyboard and
// screen-reader support; it sits invisibly over the whole frame so the frame is the handle.
// Works on phones too: it moves only when the visitor moves it.
export default function BeforeAfter({ before, after, w, h, beforeAlt, afterAlt, className = "" }) {
    const [pos, setPos] = useState(50)
    const id = useId()
    return (
        <figure className={`dl-ba ${className}`} style={{ aspectRatio: `${w} / ${h}` }}>
            <img src={`/img/projects/${after}-1600.webp`} srcSet={`/img/projects/${after}-800.webp 800w, /img/projects/${after}-1600.webp 1600w`} sizes="(min-width: 1024px) 40vw, 100vw" alt={afterAlt} width={w} height={h} loading="lazy" className="dl-ba__img" />
            <img src={`/img/projects/${before}-1600.webp`} srcSet={`/img/projects/${before}-800.webp 800w, /img/projects/${before}-1600.webp 1600w`} sizes="(min-width: 1024px) 40vw, 100vw" alt={beforeAlt} width={w} height={h} loading="lazy" className="dl-ba__img" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
            <span className="dl-ba__tag dl-ba__tag--l" aria-hidden="true">Before</span>
            <span className="dl-ba__tag dl-ba__tag--r" aria-hidden="true">After</span>
            <span className="dl-ba__line" style={{ left: `${pos}%` }} aria-hidden="true"><span className="dl-ba__knob">‹ ›</span></span>
            <label htmlFor={id} className="sr-only">Drag to compare before and after</label>
            <input id={id} type="range" min="0" max="100" value={pos} onChange={(e) => setPos(Number(e.target.value))} className="dl-ba__range" aria-valuetext={`${pos}% before`} />
        </figure>
    )
}

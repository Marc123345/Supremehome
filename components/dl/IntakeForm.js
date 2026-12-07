'use client'
import { useEffect, useRef, useState } from "react"
import { site } from "@/lib/site"

// The audit request form is the real Jotform form (site.jotformId), embedded as an iframe.
// Jotform's <script src="https://form.jotform.com/jsform/ID"> embed uses document.write,
// which does not run in a React/Next page, so this is Jotform's iframe embed with its
// auto-resize messages handled here. Style the form itself in Jotform with
// jotform/intake-form.css (Form Designer > Inject Custom CSS).
// The previous hand-built two-step form is in git history (commit 9ebf6f8 and earlier).
export default function IntakeForm({ titleId = "intake-form-title", heading = "Request a Commercial Site Audit" }) {
    const ref = useRef(null)
    const [height, setHeight] = useState(760)
    const id = site.jotformId
    const src = `https://form.jotform.com/${id}`

    useEffect(() => {
        const onMessage = (e) => {
            if (typeof e.data !== "string" || !/jotform\.com$/.test(new URL(e.origin).hostname)) return
            const [type, value, formId] = e.data.split(":")
            if (formId && formId !== String(id)) return
            if (type === "setHeight") {
                const h = parseInt(value, 10)
                if (h > 0) setHeight(h + 16)
            } else if (type === "scrollIntoView" && ref.current) {
                ref.current.scrollIntoView({ behavior: "smooth", block: "start" })
            }
        }
        window.addEventListener("message", onMessage)
        return () => window.removeEventListener("message", onMessage)
    }, [id])

    return (
        <div className="dl-jotform">
            <h2 id={titleId} className="sr-only">{heading}</h2>
            <iframe
                ref={ref}
                id={`JotFormIFrame-${id}`}
                title={heading}
                src={src}
                style={{ height }}
                allow="fullscreen"
                loading="lazy"
                scrolling="no"
            />
            <p className="dl-form__note">
                By submitting, you agree that Drylanders may contact you by phone or email about this request. See our <a href="/privacy/">Privacy Policy</a> and <a href="/terms/">Terms of Use</a>.
            </p>
            <p className="dl-form__note">
                Prefer to talk now? Call <a href={site.phoneHref}>{site.phoneDisplay}</a>. Form not loading? <a href={src} target="_blank" rel="noopener">Open it in a new tab</a>.
            </p>
        </div>
    )
}

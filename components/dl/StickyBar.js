'use client'
import { Phone } from "lucide-react"
import { site } from "@/lib/site"
import { useIntake } from "./IntakeContext"

// SPEC: locked bottom bar on mobile with click-to-call dispatch + site audit.
export default function StickyBar() {
    const { openIntake } = useIntake()
    return (
        <div className="dl-mbar" role="region" aria-label="Quick contact">
            <a href={site.phoneHref} className="dl-mbar__call"><Phone size={17} aria-hidden="true" /> Technical Dispatch</a>
            <button type="button" className="dl-mbar__audit" onClick={openIntake}>Request Site Audit</button>
        </div>
    )
}

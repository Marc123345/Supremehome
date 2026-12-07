'use client'
import { site } from "@/lib/site"
import { useIntake } from "./IntakeContext"

// SPEC: locked bottom bar on mobile with click-to-call dispatch + site audit.
export default function StickyBar() {
    const { openIntake } = useIntake()
    return (
        <div className="dl-mbar" role="region" aria-label="Quick contact">
            <a href={site.phoneHref} className="dl-mbar__call"><i className="fa fa-phone" aria-hidden="true"></i> Technical Dispatch</a>
            <button type="button" className="dl-mbar__audit" onClick={openIntake}>Request Site Audit</button>
        </div>
    )
}

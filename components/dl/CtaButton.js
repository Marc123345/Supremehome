'use client'
import { useIntake } from "./IntakeContext"

export default function CtaButton({ children = "Schedule Comprehensive On-Site Roof Audit", className = "dl-btn dl-btn--amber" }) {
    const { openIntake } = useIntake()
    return <button type="button" className={className} onClick={openIntake}>{children}<span className="icon-arrow-left" aria-hidden="true"></span></button>
}

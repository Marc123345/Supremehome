'use client'
import { ArrowRight } from "lucide-react"
import { useIntake } from "./IntakeContext"

export default function CtaButton({ children = "Schedule Comprehensive On-Site Roof Audit", className = "dl-btn dl-btn--amber", icon = true }) {
    const { openIntake } = useIntake()
    return (
        <button type="button" className={className} onClick={openIntake}>
            {children}
            {icon && <ArrowRight size={17} aria-hidden="true" />}
        </button>
    )
}

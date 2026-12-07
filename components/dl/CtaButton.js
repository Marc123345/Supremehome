'use client'
import { useIntake } from "./IntakeContext"

export default function CtaButton({ children = "Book a Roof Audit", className = "dl-btn dl-btn--amber", icon = false }) {
    const { openIntake } = useIntake()
    return (
        <button type="button" className={className} onClick={openIntake}>
            {children}
        </button>
    )
}

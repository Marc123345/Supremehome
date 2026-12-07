import Link from "next/link"

// Text wordmark until Drylanders supplies a logo file (LAUNCH BLOCKER).
export default function Logo({ light = false }) {
    return (
        <Link href="/" className="dl-logo" aria-label="Drylanders Roofing & Tuckpointing home" style={light ? { color: "#fff" } : undefined}>
            <span className="dl-logo__mark" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M2 11.5 12 4l10 7.5" stroke="#D97706" strokeWidth="2.4" strokeLinejoin="miter" />
                    <path d="M5 13v7h14v-7" stroke="#fff" strokeWidth="2" />
                    <path d="M9 20v-4.5h6V20" stroke="#fff" strokeWidth="2" />
                </svg>
            </span>
            <span>
                <span className="dl-logo__name">Drylanders</span>
                <span className="dl-logo__sub">Roofing &amp; Tuckpointing</span>
            </span>
        </Link>
    )
}

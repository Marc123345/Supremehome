import Link from "next/link"

// Text wordmark until Drylanders supplies a logo file (LAUNCH BLOCKER).
export default function Logo({ light = false }) {
    return (
        <Link href="/" className={`inline-flex items-center gap-3 ${light ? "text-white" : "text-slate"}`} aria-label="Drylanders Roofing & Tuckpointing home">
            <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-slate" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M2 11.5 12 4l10 7.5" stroke="#D97706" strokeWidth="2.4" />
                    <path d="M5 13v7h14v-7" stroke="#fff" strokeWidth="2" />
                    <path d="M9 20v-4.5h6V20" stroke="#fff" strokeWidth="2" />
                </svg>
            </span>
            <span className="leading-none">
                <span className="block font-display text-[21px] font-bold tracking-tight">Drylanders</span>
                <span className={`mt-1 block font-mono text-[10.5px] uppercase tracking-[0.1em] ${light ? "text-[#94A3B8]" : "text-[#64748B]"}`}>Roofing &amp; Tuckpointing</span>
            </span>
        </Link>
    )
}

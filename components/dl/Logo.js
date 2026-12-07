// Text wordmark until Drylanders supplies a logo file (LAUNCH BLOCKER).
// Set in the Supremehome display face so it sits with the headings.
export default function Logo({ light = false, size = "md" }) {
    const big = size === "lg"
    return (
        <span className={`inline-flex items-center gap-3 ${light ? "text-white" : "text-[var(--ink)]"}`}>
            <span className={`grid shrink-0 place-items-center rounded-[var(--r-frame)] ${light ? "bg-white/10" : "bg-[var(--ink)]"} ${big ? "size-12" : "size-10"}`} aria-hidden="true">
                <svg width={big ? 26 : 22} height={big ? 26 : 22} viewBox="0 0 24 24" fill="none">
                    <path d="M2 11.5 12 4l10 7.5" stroke="#F59E0B" strokeWidth="2.4" />
                    <path d="M5 13v7h14v-7" stroke="#fff" strokeWidth="2" />
                    <path d="M9 20v-4.5h6V20" stroke="#fff" strokeWidth="2" />
                </svg>
            </span>
            <span className="leading-none">
                <span className={`block font-display uppercase tracking-[0.02em] ${big ? "text-[2rem]" : "text-[1.75rem]"}`}>Drylanders</span>
                <span className={`mt-0.5 block text-[0.66rem] font-bold uppercase tracking-[0.16em] ${light ? "text-white/60" : "text-[var(--text-muted)]"}`}>Roofing &amp; Tuckpointing</span>
            </span>
        </span>
    )
}

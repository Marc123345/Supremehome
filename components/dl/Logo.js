// Text wordmark until Drylanders supplies a logo file (LAUNCH BLOCKER).
// Set in the display face (Bebas Neue) so it sits with the headings.
export default function Logo({ light = false, size = "md" }) {
    const big = size === "lg"
    return (
        <span className={`inline-flex items-center gap-3 ${light ? "text-white" : "text-[var(--ink)]"}`}>
            <span className={`grid shrink-0 place-items-center rounded-[var(--r-frame)] ${light ? "bg-white/10" : "bg-[var(--ink)]"} ${big ? "size-12" : "size-10"}`} aria-hidden="true">
                <svg width={big ? 30 : 26} height={big ? 30 : 26} viewBox="3 4 26 24" fill="none">
                    <path d="M4.5 15.2 16 6.6l11.5 8.6" stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M8.6 15.6 16 10.2l7.4 5.4V26H8.6z" fill="#fff" />
                    <rect x="13.6" y="19.2" width="4.8" height="6.8" fill="#0F172A" />
                </svg>
            </span>
            <span className="leading-none">
                <span className={`block font-display uppercase tracking-[0.02em] ${big ? "text-[2rem]" : "text-[1.75rem]"}`}>Drylanders</span>
                <span className={`mt-0.5 block text-[0.72rem] font-bold uppercase tracking-[0.14em] ${light ? "text-white/80" : "text-[var(--text-muted)]"}`}>Roofing &amp; Tuckpointing</span>
            </span>
        </span>
    )
}

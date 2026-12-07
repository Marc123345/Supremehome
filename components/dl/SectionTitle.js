// section head: H2 and an optional lead underneath. `tagline` is accepted but no longer
// drawn: UI8's rules drop eyebrow labels (Ridgeline restyle, Dec 2026).
export default function SectionTitle({ tagline, title, center = false, light = false, minor = false, children, id }) {
    return (
        <div className={`dl-title ${center ? "dl-title--center" : ""}`}>
            <h2 id={id} className={`dl-h2 ${minor ? "dl-h2--minor" : ""} ${light ? "!text-white" : ""}`}>{title}</h2>
            {children && <div className={`dl-lead ${light ? "!text-white/80" : ""}`}>{children}</div>}
        </div>
    )
}

// Supremehome section head: small uppercase label, Bebas H2, muted lead capped at 68ch.
export default function SectionTitle({ tagline, title, center = false, light = false, minor = false, children, id }) {
    return (
        <div className={`dl-title ${center ? "dl-title--center" : ""}`}>
            {tagline && <p className={`dl-eyebrow ${light ? "dl-eyebrow--light" : ""}`}>{tagline}</p>}
            <h2 id={id} className={`dl-h2 ${minor ? "dl-h2--minor" : ""} ${light ? "!text-white" : ""}`}>{title}</h2>
            {children && <div className={`dl-lead ${light ? "!text-white/80" : ""}`}>{children}</div>}
        </div>
    )
}

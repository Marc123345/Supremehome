// Topfloor section-title pattern (tagline + title), recolored.
export default function SectionTitle({ tagline, title, center = false, light = false, children }) {
    return (
        <div className={`section-title ${center ? "text-center" : ""}`} style={{ marginBottom: 40 }}>
            {tagline && (
                <div className="section-title__tagline-box">
                    <span className="section-title__tagline" style={light ? { color: "#FBBF24" } : undefined}>{tagline}</span>
                </div>
            )}
            <h2 className="section-title__title" style={{ ...(light ? { color: "#fff" } : {}), ...(center ? { marginLeft: "auto", marginRight: "auto" } : {}), maxWidth: 900 }}>{title}</h2>
            {children && <div className="dl-lead" style={{ marginTop: 16, ...(center ? { marginLeft: "auto", marginRight: "auto" } : {}), ...(light ? { color: "#CBD5E1" } : {}) }}>{children}</div>}
        </div>
    )
}

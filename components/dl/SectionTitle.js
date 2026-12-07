// Azzle Home 3 section heading: big medium-weight display headline, optional mono eyebrow + lead.
export default function SectionTitle({ tagline, title, center = false, light = false, children }) {
    return (
        <div className={`dl-title ${center ? "dl-title--center" : ""}`}>
            {tagline && <p className={`dl-eyebrow ${light ? "dl-eyebrow--light" : ""}`}>{tagline}</p>}
            <h2 className={`dl-h2 ${light ? "text-white" : ""}`}>{title}</h2>
            {children && <div className={`dl-lead ${light ? "text-[#CBD5E1]" : ""}`}>{children}</div>}
        </div>
    )
}

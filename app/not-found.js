import Link from "next/link"

export const metadata = { title: "Page not found | Drylanders Roofing & Tuckpointing", robots: { index: false } }

export default function NotFound() {
    return (
        <section className="dl-sec">
            <div className="global-container">
                <p className="dl-eyebrow dl-eyebrow--dark">404</p>
                <h1 className="dl-h2">This page does not exist.</h1>
                <p className="dl-lead">The page may have moved. Start from the restoration systems or contact our commercial team.</p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
                    <Link href="/" className="dl-btn dl-btn--amber">Back to home</Link>
                    <Link href="/systems/" className="dl-btn dl-btn--outline">Restoration systems</Link>
                </div>
            </div>
        </section>
    )
}

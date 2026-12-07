import Link from "next/link"
import { meta, graph, breadcrumbSchema } from "@/lib/seo"
import { LOCATIONS } from "@/lib/content"
import PageHero from "@/components/dl/PageHero"
import SectionTitle from "@/components/dl/SectionTitle"
import CtaBand from "@/components/dl/CtaBand"
import JsonLd from "@/components/dl/JsonLd"

const path = "/locations/"
export const metadata = meta({
    title: "Illinois Commercial Roof Coating Service Areas | Chicago, Joliet, Rockford, Peoria",
    description: "Commercial roof restoration across Illinois: Chicago, Elk Grove Village & O'Hare, Aurora/Naperville I-88, Joliet I-80/I-55, Rockford and Peoria.",
    path,
})

export default function Locations() {
    return (
        <>
            <JsonLd data={graph(breadcrumbSchema([{ name: "Locations", path }]))} />
            <PageHero crumbs={[{ name: "Locations", path }]} eyebrow="Statewide Illinois" h1="Illinois Commercial Roof Coating Service Areas"
                sub="Greater Chicagoland, the I-80/I-55 logistics corridors, the I-88 technology corridor, Rockford, Peoria and Central Illinois." image="chicago-skyline" />
            <section className="dl-sec">
                <div className="global-container">
                    <SectionTitle tagline="Location engine matrix" title="Substrates, site friction and regulatory anchors by market" />
                    <div className="dl-table-wrap">
                        <table className="dl-table">
                            <caption className="sr-only">Illinois metro markets</caption>
                            <thead><tr><th scope="col">Metro Market / Corridor</th><th scope="col">Core Industrial Substrates</th><th scope="col">Regional Climate &amp; Site Friction Triggers</th><th scope="col">Key Local Regulatory &amp; Environmental Anchors</th></tr></thead>
                            <tbody>
                                {LOCATIONS.map((l) => (
                                    <tr key={l.slug}>
                                        <th scope="row"><Link href={`/locations/${l.slug}/`} style={{ color: "var(--dl-slate)" }}>{l.name} →</Link></th>
                                        <td>{l.substrates}</td><td>{l.friction}</td><td>{l.anchors}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
            <CtaBand />
        </>
    )
}

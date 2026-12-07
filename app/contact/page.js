import { site } from "@/lib/site"
import { meta, graph, breadcrumbSchema, contractorSchema } from "@/lib/seo"
import PageHero from "@/components/dl/PageHero"
import IntakeForm from "@/components/dl/IntakeForm"
import JsonLd from "@/components/dl/JsonLd"

const path = "/contact/"
export const metadata = meta({
    title: "Contact Drylanders | Commercial Roof Audits Illinois",
    description: `Request a commercial site audit or call ${site.phoneDisplay}. Drylanders Roofing & Tuckpointing, ${site.address.street}, Chicago, IL.`,
    path,
})

export default function Contact() {
    return (
        <>
            <JsonLd data={graph(breadcrumbSchema([{ name: "Contact", path }]), contractorSchema())} />
            <PageHero crumbs={[{ name: "Contact", path }]} eyebrow="Commercial & Industrial Intake" h1="Request a Commercial Site Audit" sub="Active leak? Call us. Planning capital work? Send the facility details and an estimator will schedule the audit." image="inspector-roof" cta={false} />
            <section className="dl-sec">
                <div className="global-container">
                    <div className="dl-split" style={{ alignItems: "start" }}>
                        <IntakeForm heading="Two-Step Commercial Intake" />
                        <div>
                            <div className="dl-record">
                                <div className="dl-record__head">[Contact]: {site.name}</div>
                                <dl>
                                    <dt>Phone</dt><dd><a href={site.phoneHref}>{site.phoneDisplay}</a></dd>
                                    <dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
                                    <dt>Office</dt><dd>{site.address.street}, {site.address.city}, {site.address.region} {site.address.zip}</dd>
                                    <dt>Service Focus</dt><dd>Commercial &amp; Industrial roofing</dd>
                                    <dt>Service Area</dt><dd>{site.areaServed.join(", ")}</dd>
                                </dl>
                            </div>
                            <p style={{ marginTop: 20 }}><a className="dl-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.zip}`)}`} target="_blank" rel="noopener noreferrer">Open the office location in Google Maps</a></p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

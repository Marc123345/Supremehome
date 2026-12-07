import { site } from "@/lib/site"
import { meta, graph, breadcrumbSchema, contractorSchema } from "@/lib/seo"
import PageHero from "@/components/dl/PageHero"
import IntakeForm from "@/components/dl/IntakeForm"
import JsonLd from "@/components/dl/JsonLd"

const path = "/contact/"
export const metadata = meta({
    title: "Contact Drylanders | Commercial Roof Audit & Leak Dispatch Illinois",
    description: `Request a commercial site audit or call technical dispatch at ${site.phoneDisplay}. Drylanders Roofing & Tuckpointing, ${site.address.street}, Chicago, IL.`,
    path,
})

export default function Contact() {
    return (
        <>
            <JsonLd data={graph(breadcrumbSchema([{ name: "Contact", path }]), contractorSchema())} />
            <PageHero crumbs={[{ name: "Contact", path }]} eyebrow="Commercial & Industrial Intake" h1="Request a Commercial Site Audit" sub="Active leak? Call technical dispatch. Planning capital work? Send the facility details and an estimator will schedule the audit." image="inspector-roof" cta={false} />
            <section className="dl-sec">
                <div className="global-container">
                    <div className="dl-split" style={{ alignItems: "start" }}>
                        <IntakeForm heading="Two-Step Commercial Intake" />
                        <div>
                            <div className="dl-record">
                                <div className="dl-record__head">[Contact]: {site.name}</div>
                                <dl>
                                    <dt>Technical Dispatch</dt><dd><a href={site.phoneHref}>{site.phoneDisplay}</a></dd>
                                    <dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
                                    <dt>Office</dt><dd>{site.address.street}, {site.address.city}, {site.address.region} {site.address.zip}</dd>
                                    <dt>Service Focus</dt><dd>Commercial &amp; Industrial roofing</dd>
                                    <dt>Service Area</dt><dd>{site.areaServed.join(", ")}</dd>
                                </dl>
                            </div>
                            <div style={{ marginTop: 24, border: "1px solid var(--dl-steel)" }}>
                                <iframe title="Drylanders office map" src={`https://www.google.com/maps?q=${encodeURIComponent(`${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.zip}`)}&output=embed`} width="100%" height="320" style={{ border: 0, display: "block" }} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

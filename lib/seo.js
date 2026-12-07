import { site } from "./site"

export const abs = (path = "/") => site.url + path

export function meta({ title, description, path = "/", image = "/brand/og-image.png", noindex = false }) {
    const robots = site.launched && !noindex ? { index: true, follow: true } : { index: false, follow: true }
    return {
        title,
        description,
        alternates: { canonical: abs(path) },
        robots,
        openGraph: {
            title,
            description,
            url: abs(path),
            siteName: site.name,
            type: "website",
            locale: "en_US",
            images: [image.startsWith("/brand/") ? { url: abs(image), width: 1200, height: 630, alt: site.name } : { url: abs(image) }],
        },
        twitter: { card: "summary_large_image", title, description },
    }
}

const ORG_ID = abs("/#contractor")

export function contractorSchema() {
    return {
        "@type": "RoofingContractor",
        "@id": ORG_ID,
        name: site.name,
        url: abs("/"),
        image: abs("/img/spray-silicone-1600.webp"),
        description:
            "Commercial and industrial fluid-applied roof restoration contractor specializing in ASTM D6694 silicone and polyurethane systems across Greater Chicagoland and Illinois.",
        telephone: "+1-773-998-8082",
        email: site.email,
        priceRange: "$$",
        address: {
            "@type": "PostalAddress",
            streetAddress: site.address.street,
            addressLocality: site.address.city,
            addressRegion: site.address.region,
            postalCode: site.address.zip,
            addressCountry: site.address.country,
        },
        geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
        areaServed: site.areaServed.map((name) => ({ "@type": "AdministrativeArea", name })),
        knowsAbout: [
            "Silicone roof coating",
            "Elastomeric coating",
            "Cool roof",
            "ASTM D6694",
            "ASTM D6083",
            "Spray polyurethane foam roofing",
        ],
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Commercial Roof Restoration Services",
            itemListElement: [
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "High-Solids Silicone Roof Coating",
                        description: "Fluid-applied ASTM D6694 silicone restoration specified at 20 to 35 dry mils.",
                    },
                },
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "Commercial Metal Roof Restoration",
                        description: "Rust-inhibiting primer and elastomeric joint sealing for industrial standing seam roofs.",
                    },
                },
            ],
        },
    }
}

export function websiteSchema() {
    return { "@type": "WebSite", "@id": abs("/#website"), url: abs("/"), name: site.name, publisher: { "@id": ORG_ID } }
}

export function breadcrumbSchema(items) {
    // items: [{ name, path }]
    const list = [{ name: "Home", path: "/" }, ...items]
    return {
        "@type": "BreadcrumbList",
        "@id": abs((items.at(-1)?.path || "/") + "#breadcrumb"),
        itemListElement: list.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
    }
}

export function faqSchema(faqs, path = "/") {
    return {
        "@type": "FAQPage",
        "@id": abs(path + "#faq"),
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    }
}

export function serviceSchema({ name, description, path, areaServed = "Illinois" }) {
    return {
        "@type": "Service",
        "@id": abs(path + "#service"),
        name,
        description,
        serviceType: name,
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "State", name: areaServed },
        url: abs(path),
    }
}

export const graph = (...nodes) => ({ "@context": "https://schema.org", "@graph": nodes.filter(Boolean) })

export function blogPostingSchema(post) {
    const path = `/blog/${post.slug}/`
    return {
        "@type": "BlogPosting",
        "@id": abs(path + "#article"),
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.date,
        image: abs(`/img/${post.image}-1600.webp`),
        url: abs(path),
        mainEntityOfPage: abs(path),
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        inLanguage: "en-US",
    }
}

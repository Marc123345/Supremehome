import { SYSTEMS, SUBSTRATES, LOCATIONS } from "@/lib/content"

export const FOOTER_SYSTEMS = SYSTEMS.map((s) => ({ label: s.name, href: `/systems/${s.slug}/` }))
export const FOOTER_SUBSTRATES = SUBSTRATES.map((s) => ({ label: s.name, href: `/substrates/${s.slug}/` }))
export const FOOTER_LOCATIONS = LOCATIONS.map((l) => ({ label: l.name, href: `/locations/${l.slug}/` }))

export const RESOURCES = [
    { label: "Commercial Roof Inspection", href: "/commercial-roof-inspection-protocol/" },
    { label: "Section 179 Roofing Tax Deduction", href: "/section-179-roofing-tax-deduction-illinois/" },
    { label: "Illinois Cost Calculator", href: "/illinois-commercial-roof-cost-calculator/" },
]

// Primary navigation: five top-level items. Items with `groups` open a dropdown panel
// (desktop) or an expandable section (mobile); `match` lists the paths that mark it active.
export const NAV = [
    {
        label: "Services",
        match: ["/systems/", "/substrates/"],
        groups: [
            { title: "Coating systems", href: "/systems/", all: "All coating systems", items: FOOTER_SYSTEMS },
            { title: "Roof types", href: "/substrates/", all: "All roof types", items: FOOTER_SUBSTRATES },
        ],
    },
    { label: "Our Work", href: "/projects/" },
    { label: "Cost Calculator", href: "/illinois-commercial-roof-cost-calculator/" },
    {
        label: "Locations",
        match: ["/locations/"],
        groups: [{ title: "Illinois service areas", href: "/locations/", all: "All service areas", items: FOOTER_LOCATIONS }],
    },
    {
        label: "Resources",
        match: ["/commercial-roof-inspection-protocol/", "/section-179-roofing-tax-deduction-illinois/", "/blog/"],
        groups: [{
            title: "Guides", items: [
                { label: "How our roof audit works", href: "/commercial-roof-inspection-protocol/" },
                { label: "Section 179 & roof tax guide", href: "/section-179-roofing-tax-deduction-illinois/" },
                { label: "Blog", href: "/blog/" },
                { label: "Contact", href: "/contact/" },
            ],
        }],
    },
]

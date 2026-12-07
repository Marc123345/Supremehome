import { SYSTEMS, SUBSTRATES, LOCATIONS, CASE_STUDIES } from "@/lib/content"

export const NAV = [
    { label: "Systems", href: "/systems/", children: SYSTEMS.map((s) => ({ label: s.name, href: `/systems/${s.slug}/` })) },
    { label: "Substrates", href: "/substrates/", children: SUBSTRATES.map((s) => ({ label: s.name, href: `/substrates/${s.slug}/` })) },
    { label: "Cost Calculator", href: "/illinois-commercial-roof-cost-calculator/" },
    { label: "Case Studies", href: "/case-studies/", children: CASE_STUDIES.map((c) => ({ label: c.title, href: `/case-studies/${c.slug}/` })) },
    { label: "Locations", href: "/locations/", children: LOCATIONS.map((l) => ({ label: l.name, href: `/locations/${l.slug}/` })) },
    {
        label: "Resources",
        href: "/commercial-roof-inspection-protocol/",
        children: [
            { label: "Commercial Roof Inspection Protocol", href: "/commercial-roof-inspection-protocol/" },
            { label: "Section 179 Roofing Tax Deduction", href: "/section-179-roofing-tax-deduction-illinois/" },
        ],
    },
    { label: "Contact", href: "/contact/" },
]

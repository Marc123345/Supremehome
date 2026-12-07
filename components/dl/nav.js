import { SYSTEMS, SUBSTRATES, LOCATIONS } from "@/lib/content"

// Supremehome rule: the bar carries plain destinations, no mega-dropdowns. The hub pages,
// mobile menu and footer carry the deeper silo links.
export const NAV = [
    { label: "Systems", href: "/systems/" },
    { label: "Substrates", href: "/substrates/" },
    { label: "Cost Calculator", href: "/illinois-commercial-roof-cost-calculator/" },
    { label: "Our Work", href: "/projects/" },
    { label: "Blog", href: "/blog/" },
    { label: "Locations", href: "/locations/" },
    { label: "Inspection Protocol", href: "/commercial-roof-inspection-protocol/" },
]

export const RESOURCES = [
    { label: "Commercial Roof Inspection Protocol", href: "/commercial-roof-inspection-protocol/" },
    { label: "Section 179 Roofing Tax Deduction", href: "/section-179-roofing-tax-deduction-illinois/" },
    { label: "Illinois Cost Calculator", href: "/illinois-commercial-roof-cost-calculator/" },
]

export const FOOTER_SYSTEMS = SYSTEMS.map((s) => ({ label: s.name, href: `/systems/${s.slug}/` }))
export const FOOTER_SUBSTRATES = SUBSTRATES.map((s) => ({ label: s.name, href: `/substrates/${s.slug}/` }))
export const FOOTER_LOCATIONS = LOCATIONS.map((l) => ({ label: l.name, href: `/locations/${l.slug}/` }))

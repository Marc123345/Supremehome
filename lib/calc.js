// SPEC Section 6: calculation logic, ported verbatim from the TypeScript blueprint.

export const SUBSTRATE_OPTIONS = [
    { value: "epdm", label: "EPDM rubber" },
    { value: "metal", label: "Metal (standing-seam or R-panel)" },
    { value: "tpo", label: "TPO or PVC single-ply" },
    { value: "modbit", label: "Built-up (BUR) or modified bitumen" },
    { value: "concrete", label: "Concrete deck" },
]

export const PONDING_OPTIONS = [
    { value: "minimal", label: "Little or none", hint: "Dries within 48 hours of rain" },
    { value: "moderate", label: "Some", hint: 'Pools up to 1" deep in a few low spots' },
    { value: "severe", label: "A lot", hint: 'Deeper than 1" in several sagging areas' },
]

export const WARRANTY_OPTIONS = [
    { value: 10, label: "10 years", hint: "20 dry mils" },
    { value: 15, label: "15 years", hint: "25 dry mils + reinforced details" },
    { value: 20, label: "20 years", hint: "32–35 dry mils + every seam reinforced" },
]

export const REGION_OPTIONS = [
    { value: "cook", label: "Cook County / City of Chicago" },
    { value: "collar", label: "Collar counties (DuPage, Lake, Will, Kane)" },
    { value: "northern", label: "Northern Illinois (Rockford / Winnebago)" },
    { value: "central", label: "Central Illinois (Peoria, Champaign-Urbana, Bloomington)" },
]

export function calculateRoofArbitrage(inputs) {
    // 1. Establish Base Restoration Cost per Sq Ft ($2.50 - $5.50 baseline)
    let baseRestoration = 3.25
    if (inputs.substrate === "metal") baseRestoration = 3.1
    if (inputs.substrate === "modbit") baseRestoration = 3.85
    if (inputs.substrate === "concrete") baseRestoration = 4.25

    // Warranty Thickness Multipliers
    if (inputs.warranty === 15) baseRestoration += 0.55
    if (inputs.warranty === 20) baseRestoration += 1.15

    // Ponding Water Preparation Multipliers
    if (inputs.ponding === "moderate") baseRestoration += 0.35
    if (inputs.ponding === "severe") baseRestoration += 0.75

    // Regional Logistics Multipliers
    if (inputs.region === "cook") baseRestoration += 0.4

    // 2. Establish Base Replacement Tear-off Cost per Sq Ft ($8.50 - $16.50+ baseline)
    let baseTearOff = 10.5
    if (inputs.substrate === "modbit" || inputs.substrate === "concrete") baseTearOff = 13.5
    if (inputs.region === "cook") baseTearOff += 2.5 // High disposal, permit, staging costs
    if (inputs.region === "collar") baseTearOff += 1.5

    // 3. Totals
    const totalRestorationLow = inputs.squareFootage * (baseRestoration * 0.92)
    const totalRestorationHigh = inputs.squareFootage * (baseRestoration * 1.08)
    const totalTearOffLow = inputs.squareFootage * (baseTearOff * 0.9)
    const totalTearOffHigh = inputs.squareFootage * (baseTearOff * 1.15)

    const capitalAvoidancePercent = Math.round((1 - totalRestorationLow / totalTearOffLow) * 100)

    // 4. Landfill Tonnage Diverted (approx 2.5 lbs/sq ft single-ply up to 6.5 lbs for BUR)
    const poundsPerSqFt = inputs.substrate === "modbit" ? 5.5 : 2.8
    const tonsDiverted = Math.round((inputs.squareFootage * poundsPerSqFt) / 2000)

    return {
        restorationRange: [totalRestorationLow, totalRestorationHigh],
        tearOffRange: [totalTearOffLow, totalTearOffHigh],
        capitalAvoidancePercent,
        tonsDiverted,
    }
}

export const usd = (n) =>
    "$" + (Math.round(n / 1000) * 1000).toLocaleString("en-US")

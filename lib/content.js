// Page copy. Sections marked SPEC are verbatim from the "Claude Master Build Spec".
// Everything else was written to the same standard to fill pages the spec lists but does not script.

export const CPA_DISCLAIMER =
    "Federal Tax Disclaimer: Under IRS Tangible Property Regulations (Treas. Reg. § 1.263(a)-3) and IRC Section 179, fluid-applied roof restorations may qualify as non-capitalized repair and maintenance expenses or accelerated capital expensing. All tax classifications depend on building structural facts, asset basis, and owner accounting posture. Consult your certified public accountant (CPA) or tax attorney to verify qualifying treatment for your facility."

// SPEC Section 2 / Section A
export const COMPARE_ROWS = [
    ["Typical Cost Range (Sq. Ft.)", "$2.50 – $5.50 / sq. ft. installed (substrate dependent)", "$8.50 – $16.50+ / sq. ft. installed"],
    ["Operational Impact", "Work typically proceeds with the building in use; low-odor products are available", "Crane staging, noise, odor and open-roof weather exposure are common"],
    ["Waste & Disposal", "Most of the existing roof stays in place, so far less material goes to landfill", "The full roof is removed and hauled away, with disposal fees"],
    ["Tax Accounting Treatment", "May qualify as a deductible repair expense in the year incurred*", "Generally depreciated as a capital improvement (39-year MACRS)*"],
    ["Service Life", "Typically specified for 10 to 20 additional years, depending on roof condition and coating thickness", "Service life of the new membrane system"],
    ["Future Re-Coating", "Can typically be cleaned and recoated at the end of its service life, subject to inspection", "Typically removed and replaced at the end of its service life"],
]

// Visual comparison (components/dl/CapexCompare.js). Cost bands use the same ranges as COMPARE_ROWS.
export const COST_BANDS = {
    restoration: { low: 2.5, high: 5.5 },
    tearOff: { low: 8.5, high: 16.5 },
    scaleMax: 18,
}
export const COMPARE_FACTORS = [
    { icon: "building", name: "Operations", a: "Your building can usually stay open while we work. Low-odor products are available.", b: "Expect cranes, noise, odor and an open roof exposed to the weather." },
    { icon: "recycle", name: "Waste & Disposal", a: "Most of the old roof stays in place, so far less goes to landfill.", b: "The whole roof is torn off and hauled away, and you pay the disposal fees." },
    { icon: "receipt", name: "Tax Treatment*", a: "May count as a repair, deductible in the year you pay for it.", b: "Usually a capital improvement, depreciated over 39 years (MACRS)." },
    { icon: "timer", name: "Service Life", a: "Typically specified for 10 to 20 more years, depending on the roof's condition and the coating thickness.", b: "The service life of the new roof system." },
    { icon: "refresh", name: "End of Life", a: "Can usually be cleaned and recoated, if an inspection confirms it.", b: "Usually torn off and replaced again." },
]
export const COMPARE_CHIPS = ["No tear-off", "Building usually stays open", "Far less landfill waste", "May qualify as a repair expense*"]

// SPEC Section F
export const HOME_FAQS = [
    {
        q: "Will a silicone roof coating hold up to Illinois winters?",
        a: "Usually, yes. High-solids silicone that meets ASTM D6694 stays flexible well below freezing, so it can move with the roof through freeze-thaw cycles. It also resists ponding water, which matters when snowmelt sits on a flat roof. Real-world performance depends on the product, how thick it is applied and the condition of the roof underneath.",
    },
    {
        q: "How much does a commercial roof coating cost in Illinois, compared with a tear-off?",
        a: "Restoration typically costs $2.50 to $5.50 per square foot in Illinois, depending on the roof's condition, its size and the coating thickness. A full tear-off and replacement typically costs $8.50 to $16.50 or more per square foot once labor, crane staging and Illinois landfill fees are included. Your actual price is set after an on-site assessment.",
    },
    {
        q: "When can roof coatings be applied in Illinois?",
        a: "Typically from about May 1 to October 15. The air and the roof surface need to be at least 40°F to 50°F and rising, and the roof surface must stay at least 5°F above the dew point while the coating goes on and starts to cure.",
    },
    {
        q: "My roof is leaking right now. Can it still be coated instead of replaced?",
        a: "Often, yes, as long as the wet insulation is limited (as a general guide, less than about 20% to 25% of the roof). We find the wet areas with an infrared moisture survey and core samples, cut out and replace the wet insulation, seal the leak points, then coat the roof. If moisture is widespread, replacement is usually the better choice.",
    },
    {
        q: "Is a roof coating taxed differently from a roof replacement?",
        a: "It can be. A coating that maintains your existing roof may count as a repair under the IRS Tangible Property Regulations (Treas. Reg. § 1.263(a)-3) and be deducted in the year you pay for it. A full replacement is generally a capital improvement depreciated over 39 years under MACRS, although Section 179 may allow faster expensing within its limits. It depends on the facts of your project, so confirm the treatment with your CPA.",
    },
]

// SPEC Section D
export const PROTOCOL = [
    {
        phase: "Step 1",
        name: "Assess",
        tags: ["Infrared scan", "Core samples"],
        title: "Find the moisture before anything else",
        text: "We scan the roof with infrared cameras to map wet insulation, then take small core samples to confirm what is inside. Any wet insulation is cut out and replaced with dry insulation before coating.",
        icon: "icon-pros",
        image: "assess-roof",
        alt: "Hard hats and inspection gear on a white commercial metal roof",
    },
    {
        phase: "Step 2",
        name: "Prepare",
        tags: ["Pressure wash", "Rust treatment"],
        title: "Clean the roof and treat rust",
        text: "We pressure-wash the roof with cleaners suited to the membrane to remove dirt, oil and chalky residue. Rust on metal is cleaned back and sealed with a rust-inhibiting primer.",
        icon: "icon-roof-cleaning",
        image: "tpo-crew",
        alt: "Crew cleaning and preparing a single-ply commercial roof",
    },
    {
        phase: "Step 3",
        name: "Reinforce",
        tags: ["Fabric-reinforced seams", "Fastener caps"],
        title: "Seal the seams and weak points",
        text: "Seams, curbs, vents, expansion joints and wall transitions are where roofs leak first. Each one gets a layer of elastomeric mastic with polyester fabric embedded in it.",
        icon: "icon-cap",
        image: "projects/p2-before",
        alt: "Flat roof with seams and vents sealed in white before coating",
    },
    {
        phase: "Step 4",
        name: "Coat",
        tags: ["Basecoat + topcoat", "25–35 dry mils"],
        title: "Spray on the coating at the specified thickness",
        text: "We spray high-solids silicone or polyurethane across the roof in crossing passes, checking the wet thickness as we go so the finished coating reaches the specified dry thickness, typically 25 to 35 dry mils.",
        icon: "icon-floor",
        image: "crew-spraying",
        alt: "Applicator spraying coating across a commercial roof",
    },
    {
        phase: "Step 5",
        name: "Verify",
        tags: ["Thickness readings", "Adhesion tests"],
        title: "Measure, photograph and hand over the records",
        text: "We measure coating thickness and adhesion across the roof, then give you the readings, photos and completed scope for your building records.",
        icon: "icon-horizon",
        image: "projects/p2-after",
        alt: "Finished white coating on a flat roof",
    },
]

// SPEC Section B
export const FREEZE_THAW = {
    heading: "Why Illinois weather breaks flat roofs, and how coatings help",
    intro: "Illinois roofs swing from −15°F in a polar vortex to over 95°F in July. That constant expansion and contraction is what pulls seams apart, cracks membranes and loosens fasteners.",
    failures: [
        ["Seams pulled apart by temperature swings", "Steel framing, curbs and the roof membrane all expand and shrink at different rates. Over time, that movement pulls glued seams apart."],
        ["Ice that widens every crack", "Water that seeps into tiny cracks expands about 9% when it freezes. Each winter that widens cracks in aging EPDM and TPO and pushes metal fasteners loose."],
        ["Snowmelt that sits for days", "Standing snowmelt can break down adhesives and soften some water-based coatings, opening slow leaks."],
    ],
    solutions: [
        ["Coatings that stretch", "Coatings meeting ASTM D6694 and ASTM D6083 are made to stretch and recover as the roof moves, so they resist cracking through temperature swings."],
        ["Silicone that resists standing water", "High-solids silicone is highly resistant to ponding water and UV, two of the biggest stresses on Illinois flat roofs."],
        ["Fewer seams to fail", "A fluid-applied coating forms one continuous layer over existing seams, fasteners and splices, so fewer joints are exposed to the weather."],
    ],
}

/* ------------------------------------------------------------------ */
/* Systems                                                             */
/* ------------------------------------------------------------------ */

export const SYSTEMS = [
    {
        slug: "silicone-roof-coatings",
        name: "Silicone Roof Coatings",
        standard: "ASTM D6694",
        icon: "icon-floor",
        image: "spray-silicone",
        card: "Inorganic high-solids silicone for low-slope decks that hold ponding water.",
        // SPEC Section 3
        title: "Silicone Roof Coatings Illinois | Industrial ASTM D6694 Restoration",
        description: "Commercial high-solids ASTM D6694 silicone roof coatings for Illinois flat roofs: highly resistant to ponding water, high elongation, typically specified at 20 to 35 dry mils.",
        h1: "Silicone Roof Coatings for Illinois Commercial Roofs",
        sub: "For flat roofs that hold water. High-solids ASTM D6694 silicone resists ponding snowmelt and stays flexible through Illinois freeze-thaw cycles.",
        sections: [
            {
                h: "Why silicone handles standing water",
                paras: [
                    "Water-based acrylic coatings can soften under prolonged water immersion. High-solids silicone roof coatings are formulated from inorganic polydimethylsiloxane polymers, which are naturally water-repellent and highly resistant to standing water.",
                    "Flat and low-slope commercial roofs across Northern and Central Illinois often develop low spots that collect snowmelt during the late winter and spring thaw. High-solids silicone is formulated to resist softening, bubbling and peeling under standing water, which makes it a common choice for low-slope industrial roofs.",
                ],
            },
            {
                h: "When silicone can be applied in Illinois",
                paras: ["Silicone only bonds properly in the right conditions. We check all four before we spray:"],
                bullets: [
                    ["Season", "Typically May 1 to October 15 in Illinois. Late-autumn work is possible only with close weather monitoring."],
                    ["Roof temperature", "The roof surface must be at least 40°F and rising (50°F for some specialty primers)."],
                    ["Dew point", "The roof must stay at least 5°F above the dew point, so the coating never goes down over a thin film of condensation."],
                    ["Humidity", "Silicone cures with moisture from the air, so normal Illinois summer humidity helps it cure and become rain-safe faster."],
                ],
            },
        ],
        spec: {
            h: "How high-solids silicone measures up to ASTM D6694",
            cols: ["Physical Property", "ASTM Standard Test Method", "Industry Minimum Standard", "Typical High-Solids Product Range"],
            rows: [
                ["Solids Content by Volume", "ASTM D2697", "Minimum 85%", "92% – 96%"],
                ["Tensile Strength", "ASTM D412", "Minimum 250 psi", "350 – 550 psi"],
                ["Elongation at Break", "ASTM D412", "Minimum 150%", "350% – 500%"],
                ["Solar Reflectance Index (SRI)", "ASTM E1980", "Minimum 78", "105 – 115 (Initial White)"],
                ["Permeance", "ASTM E96", "Maximum 10.0 perms", "< 3.5 perms"],
                ["Tear Resistance", "ASTM D624", "Minimum 20 lbf/in", "35 – 45 lbf/in"],
            ],
            note: "Typical ranges for high-solids silicone products. Values vary by manufacturer and product; the data sheet for the specified coating governs.",
        },
        warranty: {
            h: "Thicker coating, longer service life",
            intro: "The thicker the coating, the longer it is specified to last. We check thickness with wet-film gauges while we spray and confirm it with dry-film readings at the end.",
            tiers: [
                ["10-year coating", "At least 20 dry mils in total (about 24 wet mils over a compatible primer)."],
                ["15-year coating", "At least 25 dry mils in total (about 30 wet mils), with reinforced detail work."],
                ["20-year coating", "30 to 35 dry mils in total, typically applied in two coats (grey base, white top) with fabric reinforcement at every curb, flashing and penetration."],
            ],
        },
        faqs: [
            {
                q: "Does high-solids silicone resist hail damage on Illinois commercial roofs?",
                a: "High-solids silicone cures to a flexible, rubber-like membrane that can absorb some impact energy. Hail resistance depends on the product, the coating thickness and what sits underneath: solid substrates such as EPDM over adhered cover boards resist hail better than soft, wet or unsupported insulation.",
            },
            {
                q: "How slippery is a white silicone roof during maintenance visits?",
                a: "Silicone can be slippery when wet, frost-covered or dusty. Roofs with regular maintenance traffic should have marked walkways, for example a contrasting walkway coat with embedded granules or walkway pads, and anyone on the roof should follow fall-protection and safe-access rules.",
            },
        ],
        substrates: ["epdm-rubber-roof-coating", "tpo-roof-coating", "modified-bitumen-bur-coating"],
    },
    {
        slug: "elastomeric-acrylic-coatings",
        name: "Elastomeric Acrylic Coatings",
        standard: "ASTM D6083",
        icon: "icon-window",
        image: "acrylic-spray",
        card: "Water-based ASTM D6083 acrylic for sloped metal and well-drained roofs.",
        title: "Elastomeric Acrylic Roof Coatings Illinois | ASTM D6083 Systems",
        description: "ASTM D6083 elastomeric acrylic roof coatings for Illinois metal and positively drained commercial roofs. High reflectivity, low VOC, multi-coat systems built to specified dry-mil thickness.",
        h1: "Elastomeric Acrylic Roof Coating Systems for Illinois Facilities",
        sub: "Water-based ASTM D6083 acrylic membranes for standing-seam metal, R-panel and positively drained low-slope roofs where reflectivity, breathability and low VOC content matter most.",
        sections: [
            {
                h: "Where acrylic works, and where it does not",
                paras: [
                    "Elastomeric acrylics are waterborne polymer emulsions. They cure by evaporation, bond well to primed metal and aged single-ply, and keep a bright white, highly reflective surface that is straightforward to clean and recoat. On roofs that shed water within 48 hours of rainfall, acrylic delivers durable protection at a lower material cost per mil than silicone.",
                    "The same chemistry is the limitation. Acrylic is not designed for standing water: prolonged immersion can re-emulsify the film. Low-slope Illinois decks with chronic ponding snowmelt are better served by high-solids silicone or a polyurethane base, and our diagnostic audit makes that call before any material is specified.",
                ],
            },
            {
                h: "What acrylic needs to cure in Illinois",
                bullets: [
                    ["Dry, warm weather", "Acrylics need dry, warm weather to coalesce. Application stops if rain, dew or overnight temperatures below 50°F are forecast before the coat skins over."],
                    ["Season", "The working window in Northern Illinois typically runs late May through mid-September, narrower than the silicone window."],
                    ["Two or more coats", "Systems are applied in at least two coats, building to the dry-mil thickness specified for the target service life."],
                    ["Primers", "Rust-inhibiting primers on ferrous metal and bleed-blocking primers over asphaltic substrates are specified before the first acrylic coat."],
                ],
            },
        ],
        spec: {
            h: "What ASTM D6083 requires of an acrylic coating",
            cols: ["Physical Property", "ASTM Standard Test Method", "ASTM D6083 Minimum"],
            rows: [
                ["Tensile Strength (initial)", "ASTM D2370", "200 psi"],
                ["Elongation at Break (initial)", "ASTM D2370", "100%"],
                ["Permeance", "ASTM D1653", "50 perms maximum"],
                ["Water Swelling", "ASTM D471", "20% maximum"],
                ["Low-Temperature Flexibility", "ASTM D522", "Pass after accelerated weathering"],
                ["Fungi Resistance", "ASTM G21", "Rating of 0"],
            ],
            note: "Values are the published ASTM D6083 minimums. Product data sheets for the specified coating are available on request.",
        },
        faqs: [
            {
                q: "Is acrylic or silicone better for an Illinois metal roof?",
                a: "On sloped standing-seam or R-panel metal that drains quickly, a primed elastomeric acrylic or aliphatic polyurethane system is usually the most cost-effective choice. Silicone is reserved for metal roofs with low slope or ponding areas, such as internal gutters and valleys.",
            },
            {
                q: "Can an acrylic-coated roof be recoated later?",
                a: "Yes. After cleaning, an acrylic roof can be recoated with acrylic at the end of its service life. Recoating with a different chemistry requires a compatibility test and, in most cases, a primer.",
            },
        ],
        substrates: ["standing-seam-metal-restoration", "modified-bitumen-bur-coating", "tpo-roof-coating"],
    },
    {
        slug: "polyurethane-roof-coatings",
        name: "Polyurethane Roof Coatings",
        standard: "ASTM C957",
        icon: "icon-cap",
        image: "crew-detailing",
        card: "Aromatic base and aliphatic top coats for high-traffic and impact-prone roofs.",
        title: "Polyurethane Roof Coatings Illinois | Industrial Urethane Restoration",
        description: "Aromatic and aliphatic polyurethane roof coatings for Illinois industrial metal, concrete and high-traffic roofs. High tensile strength, impact and foot-traffic resistance.",
        h1: "Polyurethane Roof Coatings for Hard-Working Industrial Roofs",
        sub: "Two-layer aromatic and aliphatic urethane membranes for metal plants, concrete decks and roofs that carry regular foot traffic, mechanical equipment and impact loads.",
        sections: [
            {
                h: "Why urethane suits tough roofs",
                paras: [
                    "Polyurethane coatings cure to a dense, high-tensile film with strong abrasion and impact resistance. That toughness makes urethane a common choice for manufacturing roofs with heavy maintenance traffic, rooftop process equipment, and metal panels that move with every freeze-thaw cycle.",
                    "Systems are typically built in two layers: an aromatic urethane basecoat for strength and adhesion, then an aliphatic urethane topcoat that holds color and resists UV breakdown. The combination is referenced to ASTM C957 for high-solids, fluid-applied polyurethane membranes.",
                ],
            },
            {
                h: "How a urethane system is built",
                bullets: [
                    ["Basecoat", "Aromatic urethane applied over primed, clean substrate to build tensile strength and seal fasteners, laps and transitions."],
                    ["Topcoat", "Aliphatic urethane for UV stability and color retention, specified in white or light grey for reflectivity."],
                    ["Moisture Sensitivity", "Urethanes are sensitive to moisture during application, so substrate dryness is verified with a moisture meter before spraying."],
                    ["Recoat Windows", "Each layer must be topcoated within the manufacturer's recoat window to keep inter-coat adhesion."],
                ],
            },
        ],
        faqs: [
            {
                q: "When should a facility choose polyurethane over silicone?",
                a: "Urethane is the better fit when the roof sees frequent foot traffic, impact from equipment or hail, or when the topcoat needs to be recoated with a different chemistry later. Silicone remains the stronger choice for chronic ponding water.",
            },
            {
                q: "Does polyurethane work on concrete roof decks?",
                a: "Yes. Breathable, crack-bridging aliphatic polyurethane over an epoxy moisture-mitigation primer is one of the two systems we specify for cast-in-place and precast concrete decks.",
            },
        ],
        substrates: ["standing-seam-metal-restoration", "industrial-concrete-deck-coating", "epdm-rubber-roof-coating"],
    },
    {
        slug: "spray-foam-roofing",
        name: "Spray Foam Roofing",
        standard: "SPF + Coating",
        icon: "icon-attic",
        image: "crew-spraying",
        card: "Closed-cell SPF to add insulation, build slope and seal the deck in one pass.",
        title: "Spray Foam Roofing Illinois | Commercial SPF Roof Systems",
        description: "Closed-cell spray polyurethane foam (SPF) roofing for Illinois commercial buildings. Adds insulation, builds slope to drain and seals the deck, protected by a silicone or urethane coating.",
        h1: "Spray Polyurethane Foam (SPF) Commercial Roof Systems",
        sub: "Closed-cell foam that adds continuous insulation, can build slope to reduce ponding and seals the deck in one layer, finished with a protective elastomeric coating.",
        sections: [
            {
                h: "How spray foam roofing works",
                paras: [
                    "Two liquid components are mixed at the spray gun and expand on contact, bonding to the existing deck and curing into rigid closed-cell foam. The result is a seamless, fully adhered layer with no fasteners, laps or seams.",
                    "Foam thickness can be varied across the roof to build slope toward drains, which can reduce chronic ponding on Illinois flat roofs. Every SPF roof needs a UV-stable coating, typically silicone or aliphatic urethane, renewed on a maintenance cycle.",
                ],
            },
            {
                h: "Insulation, air sealing and upkeep",
                bullets: [
                    ["Insulation", "Closed-cell SPF adds continuous insulation. Whether a project meets Illinois Energy Conservation Code requirements depends on the design and is confirmed with the local building official."],
                    ["Air Barrier", "A fully adhered foam layer reduces air leakage at the roof deck, which matters for conditioned warehouses and offices."],
                    ["Weather Limits", "SPF requires dry substrates, low wind and temperatures inside the manufacturer's range, so it is scheduled within the warm-season window."],
                    ["Coating Maintenance", "The protective coating is inspected periodically and recoated at the end of its service life to keep the foam protected."],
                ],
            },
        ],
        faqs: [
            {
                q: "Can spray foam be installed over an existing commercial roof?",
                a: "Often, yes. If the existing roof is dry and well attached, SPF can be applied over it after wet areas found in the infrared survey are removed. Code limits on the number of roof layers still apply.",
            },
            {
                q: "Is SPF roofing a coating or a new roof?",
                a: "SPF is a roof system: the foam is the waterproofing and insulation layer, and the coating protects the foam from UV. That differs from a restoration coating, which renews an existing membrane.",
            },
        ],
        substrates: ["modified-bitumen-bur-coating", "standing-seam-metal-restoration", "industrial-concrete-deck-coating"],
    },
]

/* ------------------------------------------------------------------ */
/* Substrates                                                          */
/* ------------------------------------------------------------------ */

export const SUBSTRATES = [
    {
        slug: "standing-seam-metal-restoration",
        name: "Standing-Seam & R-Panel Metal",
        short: "Metal",
        icon: "icon-window",
        image: "crew-detailing",
        // SPEC Section C + 4B
        problem: "Fasteners work loose, seams open as the panels expand and contract, and rust spreads along fastener lines and gutters.",
        solution: "We wash the roof, prime the rust, cap every fastener and reinforce the seams, then coat it in acrylic or polyurethane.",
        title: "Standing-Seam & R-Panel Metal Roof Restoration Illinois",
        description: "Industrial metal roof restoration across Illinois: fastener encapsulation, rust-inhibiting primers and reinforced seams under elastomeric acrylic or polyurethane coatings.",
        h1: "Standing-Seam & R-Panel Industrial Metal Roof Restoration",
        sub: "Treat surface rust, reinforce seams and seal exposed fasteners on industrial metal roofs with elastomeric and polyurethane coating systems.",
        diagnosticsHeading: "Why Illinois metal roofs leak",
        diagnostics: [
            ["Loose fasteners and dried-out washers", "Panels expand and contract every day, slowly backing the fasteners out. Their rubber washers dry out in the sun and let rain straight in."],
            ["Seams that open with the seasons", "Metal panels move a lot between summer and winter. That movement breaks down the sealant tape in the laps and seams."],
            ["Rust along gutters and edges", "Water sitting in clogged gutters and at cut panel edges strips the factory finish, and rust spreads from there."],
        ],
        protocol: [
            ["Tighten and cap the fasteners", "Fasteners are inspected and tightened, or replaced with oversized corrosion-resistant fasteners where needed. Each fastener head is sealed under an elastomeric polymer encapsulation cap."],
            ["Treat the rust", "High-pressure washing removes loose scale, then a rust-inhibiting primer is applied to stabilize remaining surface rust before coating."],
            ["Reinforce the seams", "Horizontal end-laps, vertical seams, ridge caps and flashings receive an elastomeric basecoat with embedded polyester fabric, so the joints can move with the panels."],
            ["Apply the coating", "An aliphatic polyurethane or elastomeric acrylic (ASTM D6083) system is applied, selected for its ability to move with the expansion cycles of metal panels."],
        ],
        systems: ["elastomeric-acrylic-coatings", "polyurethane-roof-coatings"],
    },
    {
        slug: "epdm-rubber-roof-coating",
        name: "Aged EPDM Rubber",
        short: "EPDM",
        icon: "icon-floor",
        image: "spray-silicone",
        problem: "The rubber turns chalky, seam adhesive lets go, and the shrinking membrane pulls flashings away from walls and curbs.",
        solution: "We clean and prime the rubber, reinforce every seam and curb with fabric, then coat it in high-solids ASTM D6694 silicone.",
        title: "EPDM Rubber Roof Coating & Restoration Illinois",
        description: "Aged black EPDM roof restoration in Illinois: decontaminating wash, adhesion primer, reinforced seams and ASTM D6694 silicone at 25–35 dry mils.",
        h1: "Aged EPDM Rubber Roof Restoration & Coating in Illinois",
        sub: "Restore oxidized, seam-damaged black EPDM membranes with a seamless, reflective silicone coating, typically specified for 10 to 20 more years of service.",
        diagnosticsHeading: "Why EPDM roofs fail",
        diagnostics: [
            ["Chalky, sun-damaged rubber", "Decades of UV and ozone break the rubber's surface down into a chalky residue. A coating will not bond to it unless it is washed and primed properly."],
            ["Seams coming unglued", "The tapes and adhesives holding the seams dry out and separate after years of temperature swings and winter ice."],
            ["Shrinkage pulling at curbs and walls", "Unreinforced EPDM shrinks 2% to 4% over its life. That pull tears flashings away from walls, curbs and penetrations."],
        ],
        protocol: [
            ["Deep clean", "The membrane is pressure-washed with a rinseable EPDM cleaner to remove surface chalk, grease and atmospheric fallout."],
            ["Prime and test adhesion", "A bonding wash or primer made for EPDM is applied, and adhesion test patches confirm the coating bonds before the full roof is coated."],
            ["Reinforce seams and curbs", "Every seam, flashing, drain and curb gets a high-solids sealant with heavy polyester fabric embedded in it."],
            ["Apply the silicone", "A high-solids silicone basecoat and topcoat are spray-applied at the specified thickness, typically 25 to 35 dry mils, turning the black surface white and reflective."],
        ],
        systems: ["silicone-roof-coatings", "polyurethane-roof-coatings"],
    },
    {
        slug: "tpo-roof-coating",
        name: "Weathered TPO & PVC Single-Ply",
        short: "TPO / PVC",
        icon: "icon-pros",
        image: "tpo-crew",
        problem: "The membrane chalks and develops fine cracks, and heat-welded seams come apart after years of standing water.",
        solution: "A wash primer lets the coating grip the slick surface. We patch damaged areas, then apply a reflective silicone coating.",
        title: "TPO Roof Coating & Restoration Illinois | Weathered Single-Ply",
        description: "Weathered TPO and PVC roof restoration in Illinois: seam probing, scrim patching, adhesion primers and reflective silicone coatings over aged single-ply.",
        h1: "Weathered TPO & PVC Single-Ply Roof Restoration in Illinois",
        sub: "Restore chalked, micro-fissured and seam-compromised single-ply membranes with targeted scrim repairs and a reflective, ponding-resistant silicone membrane.",
        diagnosticsHeading: "How single-ply roofs age in Illinois",
        diagnostics: [
            ["Brittle, cracking membrane (PVC)", "PVC membranes lose plasticizers over time, becoming stiff and brittle. Brittle sheets crack at folds, corners and around penetrations when cold weather contracts the roof."],
            ["Worn-through surface (TPO)", "Early-generation TPO formulations weather unevenly. As the top ply erodes, the reinforcing scrim shows through and the membrane loses its waterproofing thickness."],
            ["Seams that look sealed but are not", "Seams welded at the wrong temperature or contaminated during install can look intact but peel open under probing, especially along drain lines that hold water for days after a thaw."],
        ],
        protocol: [
            ["Probe the seams and test adhesion", "Every heat-welded seam is probed and test patches are pulled to confirm the coating will bond to the specific membrane before a system is specified."],
            ["Prime the surface", "A specialized wash primer lowers the surface tension of the slick single-ply surface so the coating can wet out and grip the membrane."],
            ["Repair damaged areas", "Compromised areas with exposed scrim, open seams or cracked PVC are patched with compatible base material and reinforced with polyester fabric."],
            ["Apply reflective silicone", "A high-solids ASTM D6694 silicone is applied across the field at the dry-mil thickness specified for the target service life."],
        ],
        systems: ["silicone-roof-coatings", "elastomeric-acrylic-coatings"],
    },
    {
        slug: "modified-bitumen-bur-coating",
        name: "Modified Bitumen & BUR",
        short: "Mod-Bit / BUR",
        icon: "icon-cap",
        image: "crew-spraying",
        problem: "Years of sun dry out the asphalt, leaving cracked 'alligator' surfaces, blisters and brittle seams.",
        solution: "We remove loose gravel, prime to stop asphalt bleeding through, reinforce every corner and transition, then apply a tough elastomeric coating.",
        title: "Modified Bitumen & BUR Roof Coating Illinois",
        description: "Modified bitumen and built-up roof coating in Illinois: aggregate removal, bleed-blocking primer, reinforced transitions and high-tensile elastomeric coatings.",
        h1: "Modified Bitumen & Built-Up Roof Restoration in Illinois",
        sub: "Address alligatoring, blistering and seam failure on aged asphaltic roofs with bleed-blocking primers, reinforced transitions and a high-tensile elastomeric membrane.",
        diagnosticsHeading: "Why asphalt roofs fail",
        diagnostics: [
            ["Alligator cracking", "UV exposure oxidizes the asphalt surface, which shrinks and cracks into an alligator-skin pattern. Water enters the cracks and freezes, widening them each winter."],
            ["Blisters between layers", "Moisture and air trapped between plies expand in summer heat, lifting blisters that eventually split and expose the felts underneath."],
            ["Brittle seams and flashings", "Base flashings and lap seams lose their flexibility, pulling away from parapets, curbs and drains as the building moves."],
        ],
        protocol: [
            ["Remove gravel and clean", "Loose gravel and surfacing are removed by power broom and vacuum, then the roof is cleaned to a sound, dust-free surface."],
            ["Repair blisters and cracks", "Blisters are cut, dried and re-adhered; alligatored areas and splits are filled with compatible mastic and reinforced with fabric."],
            ["Prime to stop asphalt bleed-through", "An asphalt-bleed-blocking primer stops oils in the bitumen from staining or softening the coating above it."],
            ["Apply the coating", "A silicone, acrylic or urethane coating is applied at the specified dry-mil thickness, with reinforced fabric at every internal angle and transition."],
        ],
        systems: ["silicone-roof-coatings", "elastomeric-acrylic-coatings", "spray-foam-roofing"],
    },
    {
        slug: "industrial-concrete-deck-coating",
        name: "Cast-in-Place & Pre-Cast Concrete",
        short: "Concrete",
        icon: "icon-horizon",
        image: "commercial-towers",
        problem: "Moisture rising through the slab, spiderweb cracks from freeze-thaw, and expansion joints that move and leak.",
        solution: "We seal the slab with an epoxy primer and rebuild the expansion joints, then apply a flexible coating that bridges cracks.",
        title: "Industrial Concrete Roof Deck Coating Illinois",
        description: "Concrete roof deck waterproofing in Illinois: moisture-mitigation primers, expansion joint reconstruction and crack-bridging polyurethane or silicone coatings.",
        h1: "Industrial Concrete Roof Deck Coating in Illinois",
        sub: "Protect cast-in-place and precast concrete decks from freeze-thaw cracking and joint movement with moisture-tolerant primers and crack-bridging elastomeric membranes.",
        diagnosticsHeading: "How concrete roof decks fail",
        diagnostics: [
            ["Moisture rising through the slab", "Concrete holds and transmits moisture. Coatings applied without a moisture-tolerant primer can blister as vapor pushes up from the slab."],
            ["Freeze-thaw cracking", "Water absorbed into surface pores expands when it freezes, causing scaling and networks of hairline cracks that widen each Illinois winter."],
            ["Leaking expansion joints", "Joints between precast panels and slab sections move with temperature. Failed sealants let water travel straight into the structure below."],
        ],
        protocol: [
            ["Prepare the surface", "The deck is cleaned and mechanically profiled to remove laitance, curing compounds and contaminants so the primer can penetrate."],
            ["Seal with an epoxy primer", "A penetrating epoxy primer seals the concrete pores and controls vapor drive under the finished membrane."],
            ["Rebuild the joints", "Expansion and control joints are cut out, fitted with backer rod and rebuilt with high-movement elastomeric sealant, then bridged with reinforcing fabric."],
            ["Apply a crack-bridging coating", "A breathable aliphatic polyurethane or silicone membrane is applied at full thickness to bridge hairline cracks and absorb future movement."],
        ],
        systems: ["polyurethane-roof-coatings", "silicone-roof-coatings"],
    },
]

/* ------------------------------------------------------------------ */
/* Locations                                                           */
/* ------------------------------------------------------------------ */

export const LOCATIONS = [
    {
        slug: "chicago",
        name: "Chicago",
        place: "Chicago",
        county: "Cook County",
        image: "chicago-skyline",
        substrates: "Mod-Bit, BUR, Bowstring Trusses, Aged EPDM",
        primarySubstrate: "built-up, modified bitumen or aged EPDM",
        friction: "Dense urban footprints, high crane costs, street closures, limited property lines",
        anchors: "City of Chicago building and energy codes, Cook County disposal costs, urban heat island",
        profile: "Commercial facilities in Chicago sit on tight urban sites. Tear-off projects can require street closure permits, crane staging and high Cook County disposal costs. A fluid-applied restoration brings spray equipment to the roof and typically lets work below continue.",
        climate: "Urban heat island effects push Chicago roof surface temperatures well above ambient in July, while lake-effect snow and freeze-thaw cycles stress seams in winter. Reflective coatings can lower rooftop heat gain; applicable energy code and cool roof requirements are confirmed for each project.",
        substrateLinks: ["modified-bitumen-bur-coating", "epdm-rubber-roof-coating"],
    },
    {
        slug: "elk-grove-village-ohare",
        name: "Elk Grove Village & O'Hare",
        place: "Elk Grove Village & O'Hare",
        county: "Cook County",
        image: "spray-silicone",
        substrates: "60-mil EPDM, Weathered TPO, Standing-Seam",
        primarySubstrate: "EPDM, TPO or standing-seam metal",
        friction: "Heavy industrial freight, round-the-clock operations, airport-area height limits on cranes",
        anchors: "O'Hare-area airspace limits, Elk Grove Village industrial district, Cook County disposal costs",
        profile: "The Elk Grove Village industrial district, one of the largest in the country, is home to manufacturing and freight distribution facilities that cannot easily stop for a multi-week tear-off. Fluid-applied restoration of TPO and EPDM roofs is typically carried out while the building stays in operation.",
        climate: "Many facilities near O'Hare run around the clock, and airport-area height limits can complicate crane staging. Spray equipment for fluid-applied systems is staged at roof level, and the existing roof stays in place during the work.",
        substrateLinks: ["epdm-rubber-roof-coating", "tpo-roof-coating", "standing-seam-metal-restoration"],
    },
    {
        slug: "aurora-naperville-i88",
        name: "Aurora & Naperville (I-88)",
        place: "Aurora & Naperville",
        county: "DuPage & Kane Counties",
        image: "commercial-towers",
        substrates: "EPDM Rubber, TPO Single-Ply, Metal Mansards",
        primarySubstrate: "EPDM, TPO or metal mansard",
        friction: "Class-A office campuses, tech centers, corporate aesthetics, tenant comfort",
        anchors: "DuPage and Kane County stormwater rules, occupied office campuses",
        profile: "The I-88 Technology Corridor is lined with Class-A office campuses, research centers and corporate headquarters where tenant comfort and appearance matter as much as waterproofing. Tear-off brings noise, odor and dumpsters into occupied campuses. Fluid-applied restoration renews EPDM and TPO roofs and metal mansards with low-odor systems scheduled around tenant operations.",
        climate: "Reflective restoration coatings can reduce rooftop heat gain on large office roofs, and leaving the existing roof in place keeps most roofing waste out of DuPage and Kane County landfills.",
        substrateLinks: ["epdm-rubber-roof-coating", "tpo-roof-coating", "standing-seam-metal-restoration"],
    },
    {
        slug: "joliet-i80-logistics",
        name: "Joliet / I-80 & I-55 Corridor",
        place: "Joliet & the I-80 / I-55 Corridor",
        county: "Will County",
        image: "tpo-crew",
        substrates: "Mega-Scale Single-Ply (TPO/EPDM), Precast Concrete",
        primarySubstrate: "TPO, EPDM or precast concrete",
        friction: "Very large footprints (250k–1M+ sq. ft.), wind uplift, snow drifting",
        anchors: "Will County logistics hub, CenterPoint intermodal area, freight corridors",
        profile: "Logistics buildings across Will County and the I-80/I-55 corridors often have low-slope roofs from 250,000 to over 1,000,000 square feet, exposed to wind uplift and snow drifting. A reinforced fluid-applied silicone system covers the field seams that commonly fail on roofs this size.",
        climate: "Open prairie exposure around the CenterPoint Intermodal area brings sustained winds and deep snow drifts against parapets and rooftop units. Seamless silicone membranes cover the lap seams that wind and drifting snow work at.",
        substrateLinks: ["tpo-roof-coating", "epdm-rubber-roof-coating", "industrial-concrete-deck-coating"],
    },
    {
        slug: "rockford",
        name: "Rockford & Winnebago County",
        place: "Rockford",
        county: "Winnebago County",
        image: "crew-detailing",
        substrates: "R-Panel Metal, Standing Seam, Aged Mod-Bit",
        primarySubstrate: "R-panel, standing-seam metal or modified bitumen",
        friction: "Heavy manufacturing fallout, chemical exhausts, harsh Northern IL polar vortex cycles",
        anchors: "Winnebago County industrial corridors, Rock River Valley snow and freeze cycles",
        profile: "Rockford's manufacturing plants often run in metal-framed buildings exposed to process exhaust and some of the coldest winters in the state. Corroded R-panel and standing-seam roofs can be restored in place with fastener encapsulation, rust-inhibiting primers and urethane or acrylic systems, typically while production continues below.",
        climate: "Heavy snow along the Rock River Valley and deep winter freezes drive fastener back-out and lap-seam shear on metal roofs. Reinforced seams and elastomeric coatings are designed to move with the panels through freeze-thaw cycles.",
        substrateLinks: ["standing-seam-metal-restoration", "modified-bitumen-bur-coating"],
    },
    {
        slug: "peoria",
        name: "Peoria & Central Illinois",
        place: "Peoria & Central Illinois",
        county: "Peoria & Tazewell Counties",
        image: "crew-spraying",
        substrates: "Heavy Corrugated Metal, Built-Up Pitch & Gravel",
        primarySubstrate: "corrugated metal or built-up pitch and gravel",
        friction: "Agricultural chemical exposure, coal-tar/bitumen mixes, river basin moisture shifts",
        anchors: "Illinois River Valley humidity, Tazewell and Peoria logistics, agricultural processing",
        profile: "Central Illinois manufacturers, agricultural processors and Tazewell/Peoria logistics buildings often sit under heavy corrugated metal and decades-old pitch-and-gravel roofs. Agricultural chemical exposure and coal-tar bitumen call for compatibility testing before any coating is specified.",
        climate: "Illinois River Valley humidity and moisture swings speed up corrosion on metal buildings and blistering on built-up roofs. Long metal spans need reinforced seams and high-elongation coatings to handle thermal movement.",
        substrateLinks: ["standing-seam-metal-restoration", "modified-bitumen-bur-coating"],
    },
]

export const bySlug = (list, slug) => list.find((x) => x.slug === slug)

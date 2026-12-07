// Page copy. Sections marked SPEC are verbatim from the "Claude Master Build Spec".
// Everything else was written to the same standard to fill pages the spec lists but does not script.

export const CPA_DISCLAIMER =
    "Federal Tax Disclaimer: Under IRS Tangible Property Regulations (Treas. Reg. § 1.263(a)-3) and IRC Section 179, fluid-applied roof restorations may qualify as non-capitalized repair and maintenance expenses or accelerated capital expensing. All tax classifications depend on building structural facts, asset basis, and owner accounting posture. Consult your certified public accountant (CPA) or tax attorney to verify qualifying treatment for your facility."

export const TRUST_STRIP = [
    { code: "ASTM D6694", label: "Liquid Silicone Specification" },
    { code: "ASTM D6083", label: "Elastomeric Acrylic Specification" },
    { code: "CRRC", label: "Cool Roof Rating Council Product Rated" },
    { code: "UL 790", label: "Class A Fire Rated Systems" },
    { code: "FM 4470", label: "Approved Combinations" },
    { code: "10–20 YR", label: "Manufacturer NDL Backed" },
]

// SPEC Section 2 / Section A
export const COMPARE_ROWS = [
    ["Typical Cost Range (Sq. Ft.)", "$2.50 – $5.50 / sq. ft. installed (substrate dependent)", "$8.50 – $16.50+ / sq. ft. installed"],
    ["Operational Impact", "Zero downtime; no structural penetration; odorless options", "Staging cranes, noise, odor, open-roof weather risk"],
    ["Landfill Tipping Surcharges", "Diverts 95%–100% of solid roofing waste from dumps", "Substantial Cook, DuPage, or Will County tipping fees"],
    ["Tax Accounting Treatment", "Frequently 100% deductible Year 1 as Maintenance*", "39-Year MACRS capital depreciation schedule"],
    ["Warranty Security", "10- to 20-Year Manufacturer NDL Warranties", "Standard 10- to 20-Year Manufacturer Warranties"],
    ["Subsequent Re-Coatability", "Indefinitely renewable with clean and topcoat cycle", "Requires subsequent complete structural tear-off"],
]

// SPEC Section F
export const HOME_FAQS = [
    {
        q: "Can silicone roof coatings handle Illinois winter freeze-thaw cycles and heavy snow loads?",
        a: "Yes. ASTM D6694 high-solids silicone coatings feature an inorganic chemical structure that remains fully flexible below -30°F, accommodating the mechanical movement of Illinois commercial decks without splitting. Because silicone is non-porous and chemically inert, ponding snowmelt cannot penetrate the membrane or degrade its bond during prolonged winter freezes.",
    },
    {
        q: "How much does commercial roof coating cost per square foot in Illinois compared to tear-off?",
        a: "Commercial roof restoration in Illinois typically ranges from $2.50 to $5.50 per square foot depending on substrate condition, roof size, and warranty duration. Full roof tear-off and replacement typically costs between $8.50 and $16.50+ per square foot once labor, crane staging, and Illinois landfill tipping fees are factored in.",
    },
    {
        q: "What is the optimal temperature window for commercial roof coating applications in Illinois?",
        a: "The reliable spray application window in Illinois runs from approximately May 1 through October 15. Ambient and substrate temperatures must be at least 40°F to 50°F and rising, and the substrate surface temperature must stay at least 5°F above the dew point during both application and the initial cure cycle.",
    },
    {
        q: "Can an active leaking commercial roof in Illinois be coated instead of replaced?",
        a: "Yes, provided wet insulation does not exceed 20% to 25% of the total roof assembly. Our protocol identifies trapped water using infrared moisture scans, excises and replaces isolated wet insulation cores with fresh dry boards, seals all active structural penetrations, and encapsulates the entire roof with a seamless protective membrane.",
    },
    {
        q: "How does the IRS tax code treat commercial roof restoration versus complete replacement?",
        a: "Roof coatings are frequently classified as maintenance and repairs under IRS Tangible Property Regulations (Treas. Reg. § 1.263(a)-3), enabling potential 100% deduction in the calendar year executed. Full replacement represents a capital improvement that must typically be depreciated over 39 years under MACRS, or phased through IRC Section 179 caps. Facility owners should consult their CPA to confirm specific eligibility.",
    },
]

// SPEC Section D
export const PROTOCOL = [
    {
        phase: "Phase 1",
        name: "Diagnostic Audit",
        tags: ["FLIR Infrared Scan", "ASTM Core Sampling"],
        title: "Infrared Moisture Scan & Core Cut Audit",
        text: "High-resolution FLIR aerial/handheld thermal imaging maps all subsurface moisture entrapped in insulation boards. Physical core samples identify deck conditions. Trapped wet insulation is removed and replaced with matching dry polyisocyanurate prior to coating.",
        icon: "icon-pros",
    },
    {
        phase: "Phase 2",
        name: "Surface Preparation",
        tags: ["3,500 PSI Wash", "Rust Neutralization"],
        title: "3,500 PSI Biodegradable Prep & Rust Encapsulation",
        text: "Substrates are pressure-washed using non-toxic wash formulas to eliminate atmospheric soot, oils, and chalk. Ferrous rust on metal structures is mechanically prepared and sealed with rust-inhibiting chemical primers.",
        icon: "icon-roof-cleaning",
    },
    {
        phase: "Phase 3",
        name: "Seam Reinforcement",
        tags: ["Fabric Banding", "Fastener Caps"],
        title: "Polyester-Reinforced Seam & Curb Detailing",
        text: "All critical roof penetration points, RTU curbs, expansion joints, parapet transitions, and membrane laps are encapsulated with elastomeric mastic and heavy-duty spunbond polyester stitch-bonded fabric.",
        icon: "icon-cap",
    },
    {
        phase: "Phase 4",
        name: "Fluid Application",
        tags: ["High-Solids Basecoat", "25–35 Dry Mils Total"],
        title: "High-Solids Fluid-Applied Application (25–35 Dry Mils)",
        text: "Specialized hydraulic airless spray equipment applies high-solids silicone or polyurethane across the field of the roof in precise cross-hatch passes, hitting precise wet-film gauges to reach the required Dry Film Thickness (DFT).",
        icon: "icon-floor",
    },
    {
        phase: "Phase 5",
        name: "Manufacturer Certification",
        tags: ["Third-Party Wet Mil Audit", "10- to 20-Year NDL Issuance"],
        title: "Manufacturer Inspection & 10- to 20-Year NDL Warranty Issuance",
        text: "A dedicated technical field representative from the system manufacturer (e.g., Carlisle, GE, Gaco) conducts an independent on-site audit to measure dry film thickness and adhesion strength before issuing the formal No Dollar Limit Warranty.",
        icon: "icon-horizon",
    },
]

// SPEC Section B
export const FREEZE_THAW = {
    heading: "The Physics of Illinois Roof Failure—And How High-Elongation Polymers Solve It",
    intro: "Commercial roofing structures throughout Northern and Central Illinois endure one of the most mechanically demanding microclimates in North America. Between winter polar vortex events reaching -15°F and humid July ambient temperatures exceeding 95°F, low-slope roofs experience extreme thermal shock cycles.",
    failures: [
        ["Thermal Shock Shear", "Differing thermal expansion rates between steel purlins, perimeter curbs, and single-ply membranes pull standard adhesive seams apart."],
        ["Freeze-Thaw Frost Wedging", "Water trapped in microscopic surface voids expands approximately 9% upon freezing, tearing aged EPDM seams, cracking weathered TPO formulations, and popping exposed metal fasteners."],
        ["Ponding Snowmelt Degradation", "Prolonged contact with standing snowmelt breaks down organic adhesives and emulsifies inferior water-based coatings, creating chronic water entry paths."],
    ],
    solutions: [
        ["Elongation Exceeding 350%", "Formulations engineered under ASTM D6694 and ASTM D6083 stretch and contract elastomeric membranes seamlessly across extreme temperature shifts without cracking, fissuring, or splitting."],
        ["Monolithic Inorganic Siloxanes", "High-solids silicone chemistry features an inorganic chemical backbone that is completely inert to ponding water and impervious to the intense UV degradation common during humid Illinois summers."],
        ["Zero Seam Vulnerabilities", "By eliminating factory laps, mechanical fastener penetration gaps, and field-glued splices, the restored system creates an uninterrupted fluid boundary across the entire roof plane."],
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
        description: "Commercial high-solids ASTM D6694 silicone roof coatings engineered for Illinois flat roofs. Impervious to ponding water, 350%+ elongation, 10- to 20-year NDL warranties.",
        h1: "High-Solids Silicone Commercial Roof Restoration Systems",
        sub: "Engineered ASTM D6694 inorganic silicone membranes that permanently eliminate ponding water damage, seal persistent leaks, and resist severe Illinois freeze-thaw cycles.",
        sections: [
            {
                h: "Technical Chemistry & Ponding Water Engineering",
                paras: [
                    "Unlike organic, water-based acrylic coatings that re-emulsify and break down under prolonged water immersion, high-solids silicone roof coatings are formulated from pure inorganic polydimethylsiloxane polymers. This unique chemistry forms a chemical bond that is naturally hydrophobic and completely impervious to standing water.",
                    "Flat and low-slope commercial roofs across Northern and Central Illinois inevitably develop localized structural deflections that collect ponding snowmelt during the late winter and spring thaw. High-solids silicone chemistry resists softening, bubbling, or peeling beneath standing water, making it the premier protective technology for low-slope industrial facilities across the state.",
                ],
            },
            {
                h: "Application Window Engineering (Illinois Weather Realities)",
                paras: ["Proper execution of fluid-applied silicone requires strict adherence to meteorological conditions:"],
                bullets: [
                    ["Operating Season", "The optimal application window in Illinois spans May 1 through October 15. Controlled shoulder-season applications are achievable during late autumn only under rigorous atmospheric monitoring."],
                    ["Substrate Temperatures", "Substrate surfaces must register at least 40°F (and rising for moisture-cure formulations; 50°F for specialty primer variants)."],
                    ["Dew Point Safety Margins", "Substrate temperatures must remain at least 5°F above the ambient dew point to avoid applying material over microscopic condensation films, which would compromise system adhesion."],
                    ["Relative Humidity Factor", "Because high-solids silicones utilize a moisture-cure mechanism, moderate Midwest summer humidity actually accelerates proper cross-linking, allowing faster rain-safe curing compared to waterborne systems."],
                ],
            },
        ],
        spec: {
            h: "ASTM D6694 Engineering Specification Standard",
            cols: ["Physical Property", "ASTM Standard Test Method", "Industry Minimum Standard", "Our High-Solids Silicone Specification"],
            rows: [
                ["Solids Content by Volume", "ASTM D2697", "Minimum 85%", "92% – 96%"],
                ["Tensile Strength", "ASTM D412", "Minimum 250 psi", "350 – 550 psi"],
                ["Elongation at Break", "ASTM D412", "Minimum 150%", "350% – 500%"],
                ["Solar Reflectance Index (SRI)", "ASTM E1980", "Minimum 78", "105 – 115 (Initial White)"],
                ["Permeance", "ASTM E96", "Maximum 10.0 perms", "< 3.5 perms"],
                ["Tear Resistance", "ASTM D624", "Minimum 20 lbf/in", "35 – 45 lbf/in"],
            ],
        },
        warranty: {
            h: "Dry Film Thickness (DFT) & Warranty Architecture",
            intro: "To secure an independent manufacturer No Dollar Limit (NDL) warranty covering 100% of labor and materials, system thickness must be verified via certified wet-film mil combs during application and confirmed by dry-film gauge testing upon project completion:",
            tiers: [
                ["10-Year NDL Warranty", "Minimum 20 Dry Mils total coverage (requires ~24 Wet Mils over compatible primer)."],
                ["15-Year NDL Warranty", "Minimum 25 Dry Mils total coverage (requires ~30 Wet Mils with reinforced critical details)."],
                ["20-Year NDL Warranty", "Minimum 30 to 35 Dry Mils total coverage (typically installed as a two-pass system utilizing contrasting grey basecoat and bright white topcoat with full fabric encapsulation of all curbs, flashings, and structural penetrations)."],
            ],
        },
        faqs: [
            {
                q: "Does high-solids silicone resist hail damage on Illinois commercial roofs?",
                a: "High-solids silicone produces a rubberized, flexible, high-tensile membrane capable of absorbing and dispersing hail energy without micro-fissuring. When applied over solid structural substrates like EPDM or adhered cover boards, ASTM D6694 silicone systems carry UL 2218 Class 4 impact ratings, helping protect facilities against hail damage during Midwest severe weather events.",
            },
            {
                q: "How slippery is a white silicone roof during maintenance visits?",
                a: "Dry silicone provides excellent surface friction. However, wet silicone can exhibit a low coefficient of friction. For facilities requiring regular rooftop servicing of HVAC systems or manufacturing scrubbers, dedicated safety walkways are engineered by applying contrasting yellow or grey silicone topcoats embedded with heavy-duty ceramic roofing granules.",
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
        description: "ASTM D6083 elastomeric acrylic roof coatings for Illinois metal and positively drained commercial roofs. High reflectivity, low VOC, multi-coat systems with manufacturer warranties.",
        h1: "Elastomeric Acrylic Roof Coating Systems for Illinois Facilities",
        sub: "Water-based ASTM D6083 acrylic membranes for standing-seam metal, R-panel and positively drained low-slope roofs where reflectivity, breathability and low VOC content matter most.",
        sections: [
            {
                h: "Where Acrylic Fits—and Where It Does Not",
                paras: [
                    "Elastomeric acrylics are waterborne polymer emulsions. They cure by evaporation, bond well to primed metal and aged single-ply, and keep a bright white, highly reflective surface that is straightforward to clean and recoat. On roofs that shed water within 48 hours of rainfall, acrylic delivers durable protection at a lower material cost per mil than silicone.",
                    "The same chemistry is the limitation. Acrylic is not designed for standing water: prolonged immersion can re-emulsify the film. Low-slope Illinois decks with chronic ponding snowmelt are better served by high-solids silicone or a polyurethane base, and our diagnostic audit makes that call before any material is specified.",
                ],
            },
            {
                h: "Illinois Application Constraints",
                bullets: [
                    ["Cure Mechanism", "Acrylics need dry, warm weather to coalesce. Application stops if rain, dew or overnight temperatures below 50°F are forecast before the coat skins over."],
                    ["Season", "The working window in Northern Illinois typically runs late May through mid-September, narrower than the silicone window."],
                    ["Film Build", "Systems are applied in at least two coats, building to the dry-mil thickness the manufacturer requires for the chosen warranty term."],
                    ["Primers", "Rust-inhibiting primers on ferrous metal and bleed-blocking primers over asphaltic substrates are specified before the first acrylic coat."],
                ],
            },
        ],
        spec: {
            h: "ASTM D6083 Reference Properties",
            cols: ["Physical Property", "ASTM Standard Test Method", "ASTM D6083 Minimum"],
            rows: [
                ["Tensile Strength (initial)", "ASTM D2370", "200 psi"],
                ["Elongation at Break (initial)", "ASTM D2370", "100%"],
                ["Permeance", "ASTM D1653", "50 perms maximum"],
                ["Water Swelling", "ASTM D471", "20% maximum"],
                ["Low-Temperature Flexibility", "ASTM D522", "Pass after accelerated weathering"],
                ["Fungi Resistance", "ASTM G21", "Rating of 0"],
            ],
            note: "Values are the published ASTM D6083 minimums. Product-specific data sheets are provided with every proposal.",
        },
        faqs: [
            {
                q: "Is acrylic or silicone better for an Illinois metal roof?",
                a: "On sloped standing-seam or R-panel metal that drains quickly, a primed elastomeric acrylic or aliphatic polyurethane system is usually the most cost-effective choice. Silicone is reserved for metal roofs with low slope or ponding areas, such as internal gutters and valleys.",
            },
            {
                q: "Can an acrylic-coated roof be recoated later?",
                a: "Yes. After cleaning, an acrylic roof can be recoated with acrylic at the end of its warranty term. Recoating with a different chemistry requires a compatibility test and, in most cases, a primer.",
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
        h1: "Industrial Polyurethane Roof Restoration Systems",
        sub: "Two-layer aromatic and aliphatic urethane membranes for metal plants, concrete decks and roofs that carry regular foot traffic, mechanical equipment and impact loads.",
        sections: [
            {
                h: "Why Urethane for Demanding Roofs",
                paras: [
                    "Polyurethane coatings cure to a dense, high-tensile film with strong abrasion and impact resistance. That toughness makes urethane the preferred system for manufacturing roofs with heavy maintenance traffic, rooftop process equipment, and metal panels that move with every freeze-thaw cycle.",
                    "Systems are typically built in two layers: an aromatic urethane basecoat for strength and adhesion, then an aliphatic urethane topcoat that holds color and resists UV breakdown. The combination is referenced to ASTM C957 for high-solids, fluid-applied polyurethane membranes.",
                ],
            },
            {
                h: "System Build & Illinois Considerations",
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
        sub: "Closed-cell foam that adds continuous insulation, builds tapered slope to eliminate ponding and seals the deck in one monolithic layer, finished with a protective elastomeric coating.",
        sections: [
            {
                h: "How SPF Roofing Works",
                paras: [
                    "Two liquid components are mixed at the spray gun and expand roughly 30 times on contact, bonding to the existing deck and curing into rigid closed-cell foam within seconds. The result is a seamless, fully adhered layer with no fasteners, laps or seams.",
                    "Foam thickness can be varied across the roof to build slope toward drains, which makes SPF a practical fix for chronic ponding on Illinois flat roofs. Every SPF roof is protected by a UV-stable coating, typically silicone or aliphatic urethane, which is renewed on a maintenance cycle.",
                ],
            },
            {
                h: "Illinois Energy Code & Insulation Value",
                bullets: [
                    ["Insulation", "Closed-cell SPF adds continuous R-value per inch, helping re-roof projects meet Illinois Energy Conservation Code insulation requirements."],
                    ["Air Barrier", "A fully adhered foam layer reduces air leakage at the roof deck, which matters for conditioned warehouses and offices."],
                    ["Weather Limits", "SPF requires dry substrates, low wind and temperatures inside the manufacturer's range, so it is scheduled within the warm-season window."],
                    ["Coating Maintenance", "The protective coating is inspected periodically and recoated at the end of its warranty term to keep the foam protected."],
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
        problem: "Fastener back-out, thermal movement across end-laps, and advancing surface rust/galvanic corrosion along fastener lines and gutters.",
        solution: "High-pressure structural wash, rust-inhibiting conversion primer, mechanical fastener encapsulation caps, reinforced seam bandings, and an elastomeric acrylic or aliphatic polyurethane topcoat.",
        title: "Standing-Seam & R-Panel Metal Roof Restoration Illinois",
        description: "Industrial metal roof restoration across Illinois: fastener encapsulation, rust-inhibiting primers and reinforced seams under elastomeric acrylic or polyurethane coatings.",
        h1: "Standing-Seam & R-Panel Industrial Metal Roof Restoration",
        sub: "Terminate joint rust, bridge thermal expansion gaps, and encapsulate exposed fasteners with engineered high-tensile elastomeric and polyurethane coating systems across Illinois.",
        diagnosticsHeading: "Substrate Diagnostics: Why Illinois Metal Roofs Leak",
        diagnostics: [
            ["Fastener Back-Out & Neoprene Gasket Breakdown", "Daily thermal cycling expands and contracts metal building panels, backing structural fasteners out over time. The underlying UV-exposed neoprene washers dry rot, creating direct entry funnels for precipitation."],
            ["Lap-Seam Thermal Shear", "Metal deck panels expand and contract substantially between seasonal extremes. This movement breaks down original butyl mastic tapes within horizontal laps and vertical standing seams, breaking mechanical seals."],
            ["Oxidation and Galvanic Rust Development", "Standing water along clogged internal gutters, downspout transitions, and cut sheet edges strips away factory galvalume and paint coatings, creating advancing iron-oxide rust scaling."],
        ],
        protocol: [
            ["Mechanical Fastener Torque & Encapsulation", "Every structural fastener is systematically inspected, tightened, or replaced with an oversized corrosion-resistant fastener. Each fastener head is sealed under an elastomeric polymer encapsulation cap."],
            ["Corrosion Neutralization & Priming", "High-pressure washing strips away loose scale, followed by an application of a rust-inhibiting conversion primer that chemically transforms iron oxide into a stable, non-corrosive barrier."],
            ["Joint Reinforcement & Seam Detailing", "All horizontal end-laps, vertical seams, ridge caps, and flashings receive a heavy elastomeric basecoat with embedded flexible polyester fabric, providing up to 400% elongation across dynamic structural joints."],
            ["Protective Fluid Application", "Application of a high-tensile aliphatic polyurethane or elastomeric acrylic system (ASTM D6083) engineered to move under the expansion cycles of structural metal without delaminating."],
        ],
        systems: ["elastomeric-acrylic-coatings", "polyurethane-roof-coatings"],
    },
    {
        slug: "epdm-rubber-roof-coating",
        name: "Aged EPDM Rubber",
        short: "EPDM",
        icon: "icon-floor",
        image: "spray-silicone",
        problem: "Chalking surface oxidation, severe seam adhesive failure, and shrinkage tension pulling flashings away from parapets and curbs.",
        solution: "Solvent-free bleeder/adhesion promoters followed by polyester-reinforced fabric across all laps and curbs, sealed with a high-solids ASTM D6694 silicone topcoat.",
        title: "EPDM Rubber Roof Coating & Restoration Illinois",
        description: "Aged black EPDM roof restoration in Illinois: decontaminating wash, adhesion primer, reinforced seams and ASTM D6694 silicone at 25–35 dry mils.",
        h1: "Aged EPDM Rubber Roof Restoration & Coating in Illinois",
        sub: "Transform oxidated, seam-compromised black EPDM membranes into seamless, highly reflective systems backed by up to 20-year manufacturer NDL warranties.",
        diagnosticsHeading: "Substrate Diagnostics: The Root Causes of EPDM Failure",
        diagnostics: [
            ["Carbon Black Oxidation (Chalking)", "Decades of ultraviolet radiation and ozone exposure degrade the sacrificial polymer matrix of the EPDM, generating carbon chalk residue that inhibits new membrane adhesion unless properly washed and chemically primed."],
            ["Adhesive Splice Shear", "Original factory or field seams bonded with butyl tapes or neoprene adhesives dry out and separate under continuous thermal shock and prolonged winter ice immersion."],
            ["HVAC Curb Shrinkage Tension", "Unreinforced EPDM rubber shrinks up to 2% to 4% over its lifecycle. This physical shrinkage exerts mechanical pulling forces on parapets, penetrations, and mechanical curbs, tearing flashings away from walls."],
        ],
        protocol: [
            ["Detergent Decontaminating Wash", "High-pressure application of specialized, zero-VOC, rinseable EPDM membrane cleaner at 3,000–3,500 PSI to strip away all surface carbon black chalk, grease, and atmospheric fallout."],
            ["Polymer Adhesion Priming", "Application of a solvent-free chemical bonding wash or epoxy-polyamide primer engineered specifically to wet out the low-energy surface of synthetic rubber membranes, ensuring superior cross-hatch peel adhesion."],
            ["Mechanical Stress Reinforcement", "Every field seam, flashing lap, drain assembly, and curb transition is buttered with a high-solids elastomeric sealant and reinforced with a heavy stitch-bonded polyester scrim band."],
            ["ASTM D6694 Silicone Application", "Airless spray delivery of a high-solids silicone basecoat and topcoat at 25–35 dry mils, converting a black heat-absorbing surface into a cool, reflective, monolithic shield."],
        ],
        systems: ["silicone-roof-coatings", "polyurethane-roof-coatings"],
    },
    {
        slug: "tpo-roof-coating",
        name: "Weathered TPO & PVC Single-Ply",
        short: "TPO / PVC",
        icon: "icon-pros",
        image: "tpo-crew",
        problem: "Accelerated plasticizer migration, micro-fissuring, surface chalking, and unbonded heat-welded seams exposed to years of ponding water.",
        solution: "Specialized wash primer to lower surface tension, targeted base patching of compromised scrims, and application of a reflective elastomeric silicone topcoat.",
        title: "TPO Roof Coating & Restoration Illinois | Weathered Single-Ply",
        description: "Weathered TPO and PVC roof restoration in Illinois: seam probing, scrim patching, adhesion primers and reflective silicone coatings over aged single-ply.",
        h1: "Weathered TPO & PVC Single-Ply Roof Restoration in Illinois",
        sub: "Restore chalked, micro-fissured and seam-compromised single-ply membranes with targeted scrim repairs and a reflective, ponding-resistant silicone membrane.",
        diagnosticsHeading: "Substrate Diagnostics: How Single-Ply Ages in Illinois",
        diagnostics: [
            ["Plasticizer Migration (PVC)", "PVC membranes lose plasticizers over time, becoming stiff and brittle. Brittle sheets crack at folds, corners and around penetrations when cold weather contracts the roof."],
            ["Surface Erosion & Scrim Exposure (TPO)", "Early-generation TPO formulations weather unevenly. As the top ply erodes, the reinforcing scrim shows through and the membrane loses its waterproofing thickness."],
            ["Unbonded Heat-Welded Seams", "Seams welded at the wrong temperature or contaminated during install can look intact but peel open under probing, especially along drain lines that hold water for days after a thaw."],
        ],
        protocol: [
            ["Seam Probing & Adhesion Testing", "Every heat-welded seam is probed and test patches are pulled to confirm the coating will bond to the specific membrane before a system is specified."],
            ["Wash Primer Application", "A specialized wash primer lowers the surface tension of the slick single-ply surface so the coating can wet out and grip the membrane."],
            ["Scrim & Seam Repair", "Compromised areas with exposed scrim, open seams or cracked PVC are patched with compatible base material and reinforced with polyester fabric."],
            ["Reflective Silicone Membrane", "A high-solids ASTM D6694 silicone is applied across the field at the dry-mil thickness required for the selected manufacturer warranty."],
        ],
        systems: ["silicone-roof-coatings", "elastomeric-acrylic-coatings"],
    },
    {
        slug: "modified-bitumen-bur-coating",
        name: "Modified Bitumen & BUR",
        short: "Mod-Bit / BUR",
        icon: "icon-cap",
        image: "crew-spraying",
        problem: "Thermal alligatoring, bitumen embrittlement, blistering, and drying out from decades of intense UV exposure.",
        solution: "Removal of loose aggregate, installation of an asphalt-bleed-blocking primer, reinforcement of all internal transition angles, and high-tensile elastomeric coating application.",
        title: "Modified Bitumen & BUR Roof Coating Illinois",
        description: "Modified bitumen and built-up roof coating in Illinois: aggregate removal, bleed-blocking primer, reinforced transitions and high-tensile elastomeric coatings.",
        h1: "Modified Bitumen & Built-Up Roof Restoration in Illinois",
        sub: "Stop alligatoring, blistering and seam failure on aged asphaltic roofs with bleed-blocking primers, reinforced transitions and a high-tensile elastomeric membrane.",
        diagnosticsHeading: "Substrate Diagnostics: Why Asphaltic Roofs Fail",
        diagnostics: [
            ["Thermal Alligatoring", "UV exposure oxidizes the asphalt surface, which shrinks and cracks into an alligator-skin pattern. Water enters the cracks and freezes, widening them each winter."],
            ["Blistering & Delamination", "Moisture and air trapped between plies expand in summer heat, lifting blisters that eventually split and expose the felts underneath."],
            ["Embrittled Laps & Flashings", "Base flashings and lap seams lose their flexibility, pulling away from parapets, curbs and drains as the building moves."],
        ],
        protocol: [
            ["Aggregate Removal & Cleaning", "Loose gravel and surfacing are removed by power broom and vacuum, then the roof is cleaned to a sound, dust-free surface."],
            ["Blister & Crack Repair", "Blisters are cut, dried and re-adhered; alligatored areas and splits are filled with compatible mastic and reinforced with fabric."],
            ["Bleed-Blocking Primer", "An asphalt-bleed-blocking primer stops oils in the bitumen from staining or softening the coating above it."],
            ["High-Tensile Elastomeric Coating", "A silicone, acrylic or urethane coating is applied at the specified dry-mil thickness, with reinforced fabric at every internal angle and transition."],
        ],
        systems: ["silicone-roof-coatings", "elastomeric-acrylic-coatings", "spray-foam-roofing"],
    },
    {
        slug: "industrial-concrete-deck-coating",
        name: "Cast-in-Place & Pre-Cast Concrete",
        short: "Concrete",
        icon: "icon-horizon",
        image: "commercial-towers",
        problem: "Substrate moisture vapor transmission, spiderweb freeze-thaw cracking, and structural expansion joint movement.",
        solution: "Penetrating epoxy moisture mitigation primer, high-movement elastomeric joint reconstruction, and breathable, crack-bridging aliphatic polyurethane or silicone.",
        title: "Industrial Concrete Roof Deck Coating Illinois",
        description: "Concrete roof deck waterproofing in Illinois: moisture-mitigation primers, expansion joint reconstruction and crack-bridging polyurethane or silicone coatings.",
        h1: "Industrial Concrete Roof Deck Coating in Illinois",
        sub: "Waterproof cast-in-place and precast concrete decks against freeze-thaw cracking and joint movement with moisture-tolerant primers and crack-bridging elastomeric membranes.",
        diagnosticsHeading: "Substrate Diagnostics: Concrete Deck Failure Modes",
        diagnostics: [
            ["Moisture Vapor Transmission", "Concrete holds and transmits moisture. Coatings applied without a moisture-tolerant primer can blister as vapor pushes up from the slab."],
            ["Freeze-Thaw Spiderweb Cracking", "Water absorbed into surface pores expands when it freezes, causing scaling and networks of hairline cracks that widen each Illinois winter."],
            ["Expansion Joint Movement", "Joints between precast panels and slab sections move with temperature. Failed sealants let water travel straight into the structure below."],
        ],
        protocol: [
            ["Surface Profiling", "The deck is cleaned and mechanically profiled to remove laitance, curing compounds and contaminants so the primer can penetrate."],
            ["Epoxy Moisture-Mitigation Primer", "A penetrating epoxy primer seals the concrete pores and controls vapor drive under the finished membrane."],
            ["Joint Reconstruction", "Expansion and control joints are cut out, fitted with backer rod and rebuilt with high-movement elastomeric sealant, then bridged with reinforcing fabric."],
            ["Crack-Bridging Membrane", "A breathable aliphatic polyurethane or silicone membrane is applied at full thickness to bridge hairline cracks and absorb future movement."],
        ],
        systems: ["polyurethane-roof-coatings", "silicone-roof-coatings"],
    },
]

/* ------------------------------------------------------------------ */
/* Case studies (illustrative: see LAUNCH_BLOCKERS)                   */
/* ------------------------------------------------------------------ */

export const CASE_STUDIES = [
    {
        slug: "elk-grove-distribution-center-silicone",
        title: "Elk Grove Village Distribution Terminal",
        city: "Elk Grove Village",
        image: "spray-silicone",
        record: {
            "Facility Type": "Light Industrial Freight Warehouse (Logistics)",
            "Geographic Coordinates": "Elk Grove Village, Cook County, IL (O'Hare Submarket)",
            "Deck Area": "72,000 Square Feet",
            "Baseline Substrate": "45-mil Mechanically Attached Black EPDM",
            "Diagnostic Protocol": "Aerial FLIR Infrared Thermography + ASTM Core Cut Sampling",
            "Identified Failure Points": "4.5% Wet Polyiso Insulation; Failing Field Seams; Perimeter Shrinkage",
            "Installed Solution": "Localized Core Replacement + 100% High-Solids ASTM D6694 Silicone System",
            "Total Dry Film Thickness (DFT)": "30 Dry Mils (Two-Coat Application)",
            "Verified Capital Avoidance": "58% Reduction vs. Qualified Local Tear-Off Bid",
            "Material Warranty": "15-Year Manufacturer No Dollar Limit (NDL) Labor & Material Coverage",
        },
        // SPEC Section E
        narrative: [
            ["Facility Profile", "72,000 sq. ft. light manufacturing and logistics facility located off Busse Road, Elk Grove Village, IL."],
            ["Existing Substrate", "18-year-old mechanically attached 45-mil Black EPDM rubber membrane with failing field laps, extensive perimeter contraction, and ponding along internal drain lines."],
            ["Diagnostic Audit Findings", "Thermal infrared scanning identified approximately 4.5% wet polyisocyanurate insulation around three rooftop HVAC economizers. All other insulation areas showed high structural integrity."],
            ["Engineered Solution", "Excised and replaced 3,240 sq. ft. of wet insulation. Power-washed entire membrane with specialized EPDM rinseable cleaner. Sealed every field splice and curb perimeter with spunbond polyester fabric embedded in moisture-cure silicone mastic. Applied 100% high-solids moisture-cure white silicone coating at 30 dry mils across the entire 72,000 sq. ft. field."],
            ["Results & Return", "Diverted an estimated 38 tons of roofing waste away from regional landfills. Saved the property owner approximately 58% in direct capital expenditures compared to tear-off estimates. Achieved a fully warranted 15-Year Manufacturer No Dollar Limit (NDL) Labor and Material Warranty with zero disruptions to warehouse distribution schedules."],
        ],
        substrate: "epdm-rubber-roof-coating",
        system: "silicone-roof-coatings",
        location: "elk-grove-village-ohare",
    },
    {
        slug: "joliet-logistics-corridor-tpo-restoration",
        title: "Joliet I-80 Logistics Center TPO Restoration",
        city: "Joliet",
        image: "tpo-crew",
        record: {
            "Facility Type": "Cross-Dock Distribution Center (Logistics)",
            "Geographic Coordinates": "Joliet, Will County, IL (I-80 / I-55 Corridor)",
            "Deck Area": "To be documented",
            "Baseline Substrate": "Weathered 45-mil Mechanically Attached TPO",
            "Diagnostic Protocol": "Aerial FLIR Infrared Thermography + Seam Probe Survey",
            "Identified Failure Points": "Unbonded Heat-Welded Seams; Exposed Scrim; Ponding at Drain Lines",
            "Installed Solution": "Seam and Scrim Repair + High-Solids ASTM D6694 Silicone System",
            "Total Dry Film Thickness (DFT)": "Per manufacturer specification",
            "Verified Capital Avoidance": "Pending project data",
            "Material Warranty": "Manufacturer warranty term to be confirmed",
        },
        narrative: [
            ["Facility Profile", "Large-footprint cross-dock building in the Will County logistics hub with 24/7 truck traffic and no tolerance for interior leaks over staged freight."],
            ["Existing Substrate", "Weathered first-generation TPO with surface erosion exposing the scrim, unbonded field seams and recurring ponding along internal drain lines after snowmelt."],
            ["Engineered Solution", "Probed every seam, re-welded or stripped-in failures, patched exposed scrim, applied wash primer and a reflective high-solids silicone membrane across the field."],
            ["Results & Return", "Results to be documented from a completed Drylanders project."],
        ],
        substrate: "tpo-roof-coating",
        system: "silicone-roof-coatings",
        location: "joliet-i80-logistics",
    },
    {
        slug: "rockford-manufacturing-standing-seam",
        title: "Rockford Manufacturing Plant Standing-Seam Restoration",
        city: "Rockford",
        image: "crew-detailing",
        record: {
            "Facility Type": "Heavy Manufacturing Plant",
            "Geographic Coordinates": "Rockford, Winnebago County, IL (Rock River Valley)",
            "Deck Area": "To be documented",
            "Baseline Substrate": "Standing-Seam and R-Panel Galvalume Metal",
            "Diagnostic Protocol": "Fastener and Seam Survey + Corrosion Mapping",
            "Identified Failure Points": "Fastener Back-Out; Lap-Seam Shear; Gutter-Line Rust",
            "Installed Solution": "Fastener Encapsulation + Rust-Inhibiting Primer + Aliphatic Polyurethane System",
            "Total Dry Film Thickness (DFT)": "Per manufacturer specification",
            "Verified Capital Avoidance": "Pending project data",
            "Material Warranty": "Manufacturer warranty term to be confirmed",
        },
        narrative: [
            ["Facility Profile", "Metal-framed manufacturing plant exposed to process exhaust and harsh Northern Illinois polar vortex cycles."],
            ["Existing Substrate", "Standing-seam and R-panel metal with backed-out fasteners, broken lap mastic and advancing rust along internal gutters."],
            ["Engineered Solution", "Re-torqued or replaced fasteners, encapsulated every head, neutralized rust with a conversion primer, reinforced laps with polyester fabric, and applied an aliphatic polyurethane topcoat."],
            ["Results & Return", "Results to be documented from a completed Drylanders project."],
        ],
        substrate: "standing-seam-metal-restoration",
        system: "polyurethane-roof-coatings",
        location: "rockford",
    },
    {
        slug: "chicago-bowstring-truss-bur-coating",
        title: "Chicago Bowstring Truss Warehouse BUR Coating",
        city: "Chicago",
        image: "chicago-skyline",
        record: {
            "Facility Type": "Bowstring Truss Warehouse (Urban Industrial)",
            "Geographic Coordinates": "Chicago, Cook County, IL",
            "Deck Area": "To be documented",
            "Baseline Substrate": "Aged Built-Up Roof (BUR) over Curved Bowstring Deck",
            "Diagnostic Protocol": "FLIR Infrared Thermography + Core Cut Sampling",
            "Identified Failure Points": "Alligatoring; Blistered Plies; Failed Base Flashings",
            "Installed Solution": "Blister Repair + Bleed-Blocking Primer + Elastomeric Coating System",
            "Total Dry Film Thickness (DFT)": "Per manufacturer specification",
            "Verified Capital Avoidance": "Pending project data",
            "Material Warranty": "Manufacturer warranty term to be confirmed",
        },
        narrative: [
            ["Facility Profile", "Classic Chicago bowstring truss warehouse on a tight urban lot where crane staging and street closures make tear-off expensive."],
            ["Existing Substrate", "Decades-old built-up roof on a curved deck showing alligatoring, blistered plies and base flashings pulling away from parapets."],
            ["Engineered Solution", "Removed loose aggregate, cut and re-adhered blisters, rebuilt flashings with reinforced mastic, applied a bleed-blocking primer and an elastomeric coating."],
            ["Results & Return", "Results to be documented from a completed Drylanders project."],
        ],
        substrate: "modified-bitumen-bur-coating",
        system: "elastomeric-acrylic-coatings",
        location: "chicago",
    },
]

/* ------------------------------------------------------------------ */
/* Locations (SPEC Section 5 matrix)                                   */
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
        anchors: "City of Chicago Energy Conservation Code, Cook County C&D Tipping Fees, Urban Heat Island",
        profile: "Operating a commercial facility within Chicago demands navigation of dense structural footprints. Traditional tear-off projects require costly street closure permits along arterial roads, expensive crane staging, and high Cook County construction tipping fees. Our fluid-applied restoration protocol brings high-performance hydraulic spray equipment onto your roof without disrupting surface transport or tenant operations.",
        climate: "Urban heat island effects push Chicago roof surface temperatures well above ambient in July, while lake-effect snow and freeze-thaw cycles stress seams in winter. Reflective coatings help facilities meet the City of Chicago Energy Conservation Code and Cool Roof requirements.",
        substrateLinks: ["modified-bitumen-bur-coating", "epdm-rubber-roof-coating"],
        caseStudy: "chicago-bowstring-truss-bur-coating",
    },
    {
        slug: "elk-grove-village-ohare",
        name: "Elk Grove Village & O'Hare",
        place: "Elk Grove Village & O'Hare",
        county: "Cook County",
        image: "spray-silicone",
        substrates: "60-mil EPDM, Weathered TPO, Standing-Seam",
        primarySubstrate: "EPDM, TPO or standing-seam metal",
        friction: "Heavy industrial freight, 24/7 mission-critical operations, FAA flight zone height restrictions",
        anchors: "O'Hare Noise/Vibration Corridor, Centex Industrial Park, Cook County Clean Air Standards",
        profile: "As the largest contiguous industrial park in North America, the Elk Grove Village Centex industrial district houses mission-critical manufacturing and freight distribution facilities. Facility directors cannot risk operational downtime, dust contamination, or interior water vulnerability from multi-week tear-off projects. We restore massive TPO and EPDM decks cleanly and rapidly, ensuring complete tenant uptime.",
        climate: "Facilities in the O'Hare Commercial Cargo District operate around the clock under FAA height restrictions that complicate crane staging. Fluid-applied systems go on with spray equipment staged at roof level, keeping freight moving and avoiding open-roof weather risk.",
        substrateLinks: ["epdm-rubber-roof-coating", "tpo-roof-coating", "standing-seam-metal-restoration"],
        caseStudy: "elk-grove-distribution-center-silicone",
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
        anchors: "DuPage/Kane County Stormwater Ordinances, I-88 Tech Corridor Aesthetic Standards",
        profile: "The I-88 Technology Corridor is lined with Class-A office campuses, research centers and corporate headquarters where tenant comfort and appearance matter as much as waterproofing. Tear-off brings noise, odor and dumpsters into occupied campuses. Fluid-applied restoration renews EPDM and TPO roofs and metal mansards with low-odor systems scheduled around tenant operations.",
        climate: "Reflective restoration coatings reduce rooftop heat gain on large office roofs, supporting tenant comfort and Illinois Energy Conservation Code goals, while keeping roofing waste out of DuPage and Kane County landfills.",
        substrateLinks: ["epdm-rubber-roof-coating", "tpo-roof-coating", "standing-seam-metal-restoration"],
        caseStudy: null,
    },
    {
        slug: "joliet-i80-logistics",
        name: "Joliet / I-80 & I-55 Corridor",
        place: "Joliet & the I-80 / I-55 Corridor",
        county: "Will County",
        image: "tpo-crew",
        substrates: "Mega-Scale Single-Ply (TPO/EPDM), Precast Concrete",
        primarySubstrate: "TPO, EPDM or precast concrete",
        friction: "Massive footprints (250k–1M+ sq. ft.), severe wind uplift, massive snow drifting",
        anchors: "Will County Logistics Hub, Ridge/CenterPoint Intermodal, Freight Corridors",
        profile: "The massive logistics hubs across Will County and the I-80/I-55 intermodal zones feature low-slope roofs spanning 250,000 to over 1,000,000 square feet. These massive expanses face sustained wind uplift and snow drifting. Our reinforced fluid-applied silicone systems eliminate thousands of yards of seam failure points while delivering significant capital savings across vast roof acreage.",
        climate: "Open prairie exposure around CenterPoint Intermodal Center brings sustained winds and deep snow drifts against parapets and rooftop units. Seamless silicone membranes remove the lap seams that wind and drifting snow exploit.",
        substrateLinks: ["tpo-roof-coating", "epdm-rubber-roof-coating", "industrial-concrete-deck-coating"],
        caseStudy: "joliet-logistics-corridor-tpo-restoration",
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
        anchors: "Winnebago Industrial Corridors, Rockford Aerospace Clusters, Rock River Freeze Zones",
        profile: "Rockford's manufacturing and aerospace plants run on metal-framed buildings that take a beating from process exhaust, chemical fallout and some of the coldest polar vortex cycles in the state. Corroded R-panel and standing-seam roofs are restored in place with fastener encapsulation, rust-inhibiting primers and urethane or acrylic systems, without shutting down production lines below.",
        climate: "Heavy snow accumulation along the Rock River Valley and deep winter freezes drive fastener back-out and lap-seam shear on metal roofs. Reinforced seams and elastomeric coatings move with the panels through each freeze-thaw cycle.",
        substrateLinks: ["standing-seam-metal-restoration", "modified-bitumen-bur-coating"],
        caseStudy: "rockford-manufacturing-standing-seam",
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
        anchors: "Caterpillar Supply Network, Illinois River Valley Microclimates, Tazewell/Peoria Logistics",
        profile: "Central Illinois facilities, from suppliers in the Caterpillar network to agricultural processors and Tazewell/Peoria logistics buildings, sit under heavy corrugated metal and decades-old pitch-and-gravel roofs. Agricultural chemical exposure and coal-tar bitumen mixes call for careful compatibility testing before any coating is specified, which is built into our diagnostic audit.",
        climate: "Illinois River Valley humidity and moisture swings accelerate corrosion on metal plants and blistering on built-up roofs. Thermal expansion across long metal spans is handled with reinforced seams and high-elongation coatings.",
        substrateLinks: ["standing-seam-metal-restoration", "modified-bitumen-bur-coating"],
        caseStudy: null,
    },
]

export const bySlug = (list, slug) => list.find((x) => x.slug === slug)

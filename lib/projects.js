// Real Drylanders job photos (roof-job-photos.zip, Dec 2026). Files live in
// public/img/projects/<src>-{800,1600}.webp, converted from the originals with metadata
// (including any GPS data) stripped. Captions describe only what the photos show; no
// customer names, addresses or performance claims.
export const PROJECTS = [
    {
        slug: "flat-roof-coating-shingle-tie-in",
        title: "Flat Roof Coating Tied In to a Shingle Roof",
        type: "Roof Coating",
        summary: "Seams and perimeter edges on the flat section were sealed first. The whole flat area was then coated white and finished up to the adjoining shingle roof.",
        beforeAfter: { before: "p1-before", after: "p1-after", w: 1200, h: 1600, beforeAlt: "Flat roof section beside a shingle roof with seams and edges sealed in white before coating", afterAlt: "The same flat roof section with the white coating complete" },
        photos: [],
    },
    {
        slug: "flat-roof-coating-brick-building",
        title: "Flat Roof Coating on a Brick Building",
        type: "Roof Coating",
        summary: "Seams, vents and penetrations were detailed and reinforced before the full roof was coated, including the run along the parapet walls.",
        photos: [
            { src: "p2-before", w: 1159, h: 1331, alt: "Flat roof with seams and vents detailed in white before coating", caption: "Before: seams and vents detailed" },
            { src: "p2-after", w: 1094, h: 703, alt: "The same flat roof with the white coating finished along the parapet walls", caption: "After: coating complete" },
        ],
    },
    {
        slug: "flat-roof-coating-long-roof",
        title: "Long Flat Roof Coating",
        type: "Roof Coating",
        summary: "A long, narrow flat roof between brick parapet walls, with the white coating being rolled on across the field.",
        photos: [
            { src: "p3-coating", w: 1200, h: 1600, alt: "Long flat roof between brick walls with white coating being rolled on", caption: "Coating being applied" },
        ],
    },
    {
        slug: "flat-roof-replacement-modified-bitumen",
        title: "Flat Roof Replacement: Modified Bitumen",
        type: "Roof Replacement",
        summary: "Where a roof could not be restored, the old roof came off, a new wood deck went down, and a torch-applied modified bitumen membrane was installed.",
        photos: [
            { src: "p4-deck", w: 897, h: 739, alt: "New wood roof deck installed with membrane rolls staged", caption: "New deck installed" },
            { src: "p4-torch", w: 1200, h: 1600, alt: "Torch-applied modified bitumen membrane being installed", caption: "Membrane going down" },
            { src: "p4-wide", w: 1200, h: 1600, alt: "Wide view of the new modified bitumen membrane", caption: "Membrane installed" },
        ],
    },
    {
        slug: "granulated-cap-sheet-installation",
        title: "Granulated Cap Sheet Installation",
        type: "Roof Replacement",
        summary: "A granulated cap sheet being installed as the finished surface of a flat roof.",
        photos: [
            { src: "p5-capsheet", w: 1200, h: 1600, alt: "Crew installing a granulated cap sheet on a flat roof", caption: "Cap sheet installation" },
        ],
    },
]

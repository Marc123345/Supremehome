// Single source of truth for Drylanders business details.
// Everything in LAUNCH_BLOCKERS must be confirmed by the client before the site goes live
// (until then `site.launched` stays false, which keeps every page noindex).

export const site = {
    launched: false,
    name: "Drylanders Roofing & Tuckpointing",
    shortName: "Drylanders",
    // LAUNCH BLOCKER: domain unknown. Used for canonicals, sitemap and schema.
    // Until the real domain is confirmed (LAUNCH BLOCKER), use the address the site is
    // actually served from so canonicals and social previews resolve. Set
    // NEXT_PUBLIC_SITE_URL on Vercel once the domain is live.
    url: process.env.NEXT_PUBLIC_SITE_URL
        || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://supremehome.vercel.app"),
    phone: "+1 773 998 8082",
    phoneDisplay: "(773) 998-8082",
    phoneHref: "tel:+17739988082",
    email: "drylandersroofing@gmail.com",
    address: {
        // LAUNCH BLOCKER: intake form said "4557 West Diversity Avenue"; assumed Diversey Ave, Chicago 60639.
        street: "4557 W Diversey Ave",
        city: "Chicago",
        region: "IL",
        zip: "60639",
        country: "US",
    },
    geo: { lat: 41.9318, lng: -87.7400 },
    campaign: "Commercial & Industrial",
    // Credentials are OFF the site until Drylanders confirms them (see LAUNCH_BLOCKERS).
    // The spec lists these manufacturers; do not publish them without written confirmation.
    manufacturersPending: ["Carlisle", "Gaco", "GE Silicones", "Henry", "Karnak"],
    // Jotform form for the two-step intake (set once the form exists).
    jotformId: "263402103153037",
    // Jotform field names (q<id>_<name>) for the intake form, filled in once the form is created.
    jotformFields: { first: "q2_q2_fullname0[first]", last: "q2_q2_fullname0[last]", email: "q3_q3_email1", phone: "q4_q4_phone2[full]", city: "q5_q5_textbox3", zip: "q6_q6_textbox4", footprint: "q7_q7_dropdown5", substrate: "q8_q8_dropdown6", page: "q9_q9_textbox7" },
    areaServed: ["Cook County", "DuPage County", "Will County", "Lake County", "Kane County", "Winnebago County", "Peoria County"],
}

export const LAUNCH_BLOCKERS = [
    "Legal review: have the client's attorney review /privacy/, /terms/, /disclaimer/, /cookies/ and /accessibility/ (Illinois governing law + Cook County venue are assumptions), the tax wording (Section 179 page, calculator, FAQs) and the coating performance claims before launch.",
    "Domain: site is served at supremehome.vercel.app for now (site.url follows the deployment). Confirm the real domain, add it in Vercel and set NEXT_PUBLIC_SITE_URL.",
    "Address: confirm 4557 W Diversey Ave, Chicago, IL 60639 (intake form said 'Diversity').",
    "CREDENTIALS REMOVED pending client: certified/approved applicator status (Carlisle, Gaco, GE Silicones, Henry, Karnak), manufacturer NDL warranties, UL 790 / UL 2218 / FM 4470 / CRRC ratings, licensing and insurance. Get written confirmation before adding any back.",
    "Case studies replaced by the blog (Dec 2026). Real Drylanders project records can be added later.",
    "Silicone spec table values (solids, tensile, SRI) describe a typical product, not a named Drylanders product.",
    "Photos: 9 real job photos added Dec 2026 (/projects/, homepage before/after, 2 blog posts, audit section). Hero and other section images are still stock; send more job photos (ideally landscape, commercial roofs) to replace them.",
    "Logo: placeholder house mark + text wordmark (also used for favicon, app icons and the social image in public/brand). Need the real logo file.",
    "Intake form posts to Jotform 263402103153037 (Marc's account). Add Drylanders' email as a notification recipient before launch.",
]

// Photo credits: public/img/assess-roof-*.webp is Pexels photo 8853521 (Pexels License: free commercial use, no attribution required).

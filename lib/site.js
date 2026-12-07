// Single source of truth for Drylanders business details.
// Everything in LAUNCH_BLOCKERS must be confirmed by the client before the site goes live
// (until then `site.launched` stays false, which keeps every page noindex).

export const site = {
    launched: false,
    name: "Drylanders Roofing & Tuckpointing",
    shortName: "Drylanders",
    // LAUNCH BLOCKER: domain unknown. Used for canonicals, sitemap and schema.
    url: "https://www.drylandersroofing.com",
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
    // LAUNCH BLOCKER: manufacturer certifications come from the build spec, not from Drylanders.
    manufacturers: ["Carlisle", "Gaco", "GE Silicones", "Henry", "Karnak"],
    // Jotform form for the two-step intake (set once the form exists).
    jotformId: "263402103153037",
    // Jotform field names (q<id>_<name>) for the intake form, filled in once the form is created.
    jotformFields: { first: "q2_q2_fullname0[first]", last: "q2_q2_fullname0[last]", email: "q3_q3_email1", phone: "q4_q4_phone2[full]", city: "q5_q5_textbox3", zip: "q6_q6_textbox4", footprint: "q7_q7_dropdown5", substrate: "q8_q8_dropdown6", page: "q9_q9_textbox7" },
    areaServed: ["Cook County", "DuPage County", "Will County", "Lake County", "Kane County", "Winnebago County", "Peoria County"],
}

export const LAUNCH_BLOCKERS = [
    "Domain: site.url is a guess (drylandersroofing.com). Confirm the real domain.",
    "Address: confirm 4557 W Diversey Ave, Chicago, IL 60639 (intake form said 'Diversity').",
    "Certified applicator status for Carlisle, Gaco, GE Silicones, Henry and Karnak (from the spec, unverified).",
    "10- to 20-year manufacturer NDL warranties, UL 790 Class A, FM 4470 and CRRC claims (from the spec, unverified).",
    "Case studies are illustrative examples from the spec, not Drylanders jobs. Replace with real projects or keep noindex.",
    "Silicone spec table values (solids, tensile, SRI) describe a typical product, not a named Drylanders product.",
    "Photos are stock. Replace with Drylanders job photos.",
    "Logo: text wordmark only. Need the real logo file.",
    "Intake form posts to Jotform 263402103153037 (Marc's account). Add Drylanders' email as a notification recipient before launch.",
]

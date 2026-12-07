import Link from "next/link"
import PageHero from "./PageHero"
import { site } from "@/lib/site"

// Shared layout for the legal pages. All copy is plain-language and describes what this
// site actually does; the client's attorney must review it before launch (LAUNCH_BLOCKERS).
export const LEGAL_UPDATED = "December 7, 2026"

export const LEGAL_LINKS = [
    { href: "/privacy/", label: "Privacy Policy" },
    { href: "/terms/", label: "Terms of Use" },
    { href: "/disclaimer/", label: "Disclaimer" },
    { href: "/cookies/", label: "Cookie Policy" },
    { href: "/accessibility/", label: "Accessibility" },
]

export function Mail() {
    return <a className="text-[var(--accent)] underline underline-offset-2" href={`mailto:${site.email}`}>{site.email}</a>
}
export function Tel() {
    return <a className="text-[var(--accent)] underline underline-offset-2" href={site.phoneHref}>{site.phoneDisplay}</a>
}

export default function LegalPage({ title, path, intro, sections }) {
    return (
        <>
            <PageHero crumbs={[{ name: title, path }]} eyebrow="Website Policies" h1={title} sub={`Last updated ${LEGAL_UPDATED}`} image={null} cta={false} />
            <section className="dl-sec">
                <div className="shell grid gap-12 lg:grid-cols-12">
                    <nav aria-label="Website policies" className="lg:col-span-3">
                        <ul className="lg:sticky lg:top-28">
                            {LEGAL_LINKS.map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} aria-current={l.href === path ? "page" : undefined}
                                        className={`flex min-h-[44px] items-center border-b border-[var(--border)] font-[650] ${l.href === path ? "text-[var(--accent)]" : "text-[var(--ink)] hover:text-[var(--accent)]"}`}>
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className="lg:col-span-9">
                        {intro && <p className="mb-4 max-w-[70ch] text-[1.0625rem] leading-[1.7]">{intro}</p>}
                        {sections.map((s) => (
                            <div key={s.h}>
                                <h2 className="mb-3 mt-10 font-display text-[1.75rem] uppercase leading-[1.06]">{s.h}</h2>
                                {(Array.isArray(s.p) ? s.p : [s.p]).map((para, i) => (
                                    <p key={i} className="mb-4 max-w-[70ch] leading-[1.7]">{para}</p>
                                ))}
                                {s.list && (
                                    <ul className="mb-4 max-w-[70ch] list-disc space-y-2 pl-6 leading-[1.7]">
                                        {s.list.map((li, i) => <li key={i}>{li}</li>)}
                                    </ul>
                                )}
                            </div>
                        ))}
                        <p className="mt-12 max-w-[70ch] border-t border-[var(--border)] pt-6 text-[0.95rem] leading-[1.7] text-[var(--text-muted)]">
                            {site.name} · {site.address.street}, {site.address.city}, {site.address.region} {site.address.zip} · <Mail /> · <Tel />
                        </p>
                    </div>
                </div>
            </section>
        </>
    )
}

'use client'
import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Phone, X, Mail, MapPin } from "lucide-react"
import { site } from "@/lib/site"
import { NAV, RESOURCES } from "./nav"
import Logo from "./Logo"
import CtaButton from "./CtaButton"

// Supremehome header: solid white bar, 3px accent leading edge, plain nav with a short
// underline on the active route, compact phone, one filled primary action.
export default function Header() {
    const [open, setOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const pathname = usePathname() || "/"

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8)
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    useEffect(() => setOpen(false), [pathname])

    const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href))

    return (
        <>
            <header
                className="sticky top-0 z-[100] h-[68px] border-b border-[var(--border)] bg-white transition-shadow duration-200 lg:h-[78px]"
                style={scrolled ? { boxShadow: "var(--shadow-header)" } : undefined}
            >
                <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-[var(--accent)]" />
                <div className="shell flex h-full items-center gap-6">
                    <Link href="/" className="shrink-0" aria-label={`${site.name} home`}>
                        <Logo />
                    </Link>

                    <nav aria-label="Primary" className="ms-auto hidden shrink-0 items-center gap-6 xl:flex 2xl:gap-8">
                        {NAV.map((item) => {
                            const active = isActive(item.href)
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    aria-current={active ? "page" : undefined}
                                    className={`relative shrink-0 whitespace-nowrap py-1 [font-size:var(--t-control)] font-[650] transition-colors ${active ? "text-[var(--accent)]" : "text-[var(--ink)] hover:text-[var(--accent)]"}`}
                                >
                                    {item.label}
                                    {active && <span aria-hidden className="absolute -bottom-0.5 left-0 h-[2px] w-6 bg-[var(--accent)]" />}
                                </Link>
                            )
                        })}
                    </nav>

                    <div className="ms-auto hidden shrink-0 items-center gap-4 lg:flex xl:ms-0">
                        <a href={site.phoneHref} className="flex items-center gap-2 [font-size:var(--t-control)] font-[650] text-[var(--ink)] hover:text-[var(--accent)]" aria-label={`Call ${site.phoneDisplay}`}>
                            <Phone size={16} className="shrink-0 text-[var(--accent)]" />
                            <span className="hidden 2xl:inline">{site.phoneDisplay}</span>
                        </a>
                        <span className="h-6 w-px bg-[var(--border)]" aria-hidden />
                        <CtaButton className="inline-flex h-11 items-center rounded-[var(--r-control)] bg-[var(--accent)] px-4 text-[0.875rem] font-[700] text-white transition-colors hover:bg-[var(--accent-hover)]" icon={false}>
                            Request Site Audit
                        </CtaButton>
                    </div>

                    <div className="ms-auto flex items-center gap-1 lg:ms-0 xl:hidden">
                        <a href={site.phoneHref} aria-label={`Call ${site.phoneDisplay}`} className="grid size-11 place-items-center lg:hidden">
                            <Phone size={20} className="text-[var(--accent)]" />
                        </a>
                        <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className="grid size-11 place-items-center text-[var(--ink)]">
                            <Menu size={22} />
                        </button>
                    </div>
                </div>
            </header>

            {open && <MobileMenu onClose={() => setOpen(false)} />}
        </>
    )
}

function MobileMenu({ onClose }) {
    useEffect(() => {
        const prev = document.body.style.overflow
        document.body.style.overflow = "hidden"
        const onKey = (e) => e.key === "Escape" && onClose()
        window.addEventListener("keydown", onKey)
        return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey) }
    }, [onClose])

    const row = "flex min-h-[52px] items-center border-b border-[var(--border)] text-[1.0625rem] font-[650] text-[var(--ink)] hover:text-[var(--accent)]"

    return (
        <div className="fixed inset-0 z-[120] xl:hidden" role="dialog" aria-modal="true" aria-label="Site menu">
            <button className="absolute inset-0 w-full bg-black/70" onClick={onClose} aria-label="Close menu" tabIndex={-1} />
            <div className="absolute inset-y-0 right-0 flex w-full max-w-[420px] flex-col overflow-y-auto bg-white">
                <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-[var(--border)] px-6">
                    <Link href="/" onClick={onClose} aria-label={`${site.name} home`}><Logo /></Link>
                    <button type="button" onClick={onClose} aria-label="Close menu" className="grid size-11 place-items-center rounded-[var(--r-control)] border border-[var(--border)] hover:bg-[var(--ink)] hover:text-white">
                        <X size={19} />
                    </button>
                </div>

                <nav aria-label="Mobile" className="flex-1 px-6 py-4">
                    <ul>
                        {NAV.map((item) => (
                            <li key={item.href}><Link href={item.href} onClick={onClose} className={row}>{item.label}</Link></li>
                        ))}
                    </ul>
                    <p className="mb-1 mt-8 [font-size:var(--t-label)] font-[700] uppercase tracking-[0.16em] text-[var(--text-muted)]">Resources</p>
                    <ul>
                        {RESOURCES.filter((r) => !NAV.some((n) => n.href === r.href)).map((item) => (
                            <li key={item.href}><Link href={item.href} onClick={onClose} className={row}>{item.label}</Link></li>
                        ))}
                        <li><Link href="/contact/" onClick={onClose} className={row}>Contact</Link></li>
                    </ul>
                </nav>

                <div className="shrink-0 space-y-3 px-6 pb-8 pt-2">
                    <CtaButton className="dl-btn dl-btn--amber w-full" icon={false}>Request Commercial Site Audit</CtaButton>
                    <a href={site.phoneHref} className="dl-btn dl-btn--outline w-full">
                        <Phone size={16} className="text-[var(--accent)]" /> Call {site.phoneDisplay}
                    </a>
                    <div className="space-y-2.5 pt-4 text-[0.95rem]">
                        <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 hover:text-[var(--accent)]"><Mail size={14} className="shrink-0" />{site.email}</a>
                        <p className="flex items-start gap-2.5"><MapPin size={14} className="mt-1 shrink-0" />{site.address.street}, {site.address.city}, {site.address.region} {site.address.zip}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

'use client'
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Phone, X, Mail, MapPin, ChevronDown, ArrowRight } from "lucide-react"
import { site } from "@/lib/site"
import { NAV } from "./nav"
import Logo from "./Logo"
import CtaButton from "./CtaButton"

// header: solid white bar, 3px accent leading edge, plain nav with a short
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

                    <nav aria-label="Primary" className="ms-auto hidden shrink-0 xl:block">
                        <ul className="flex items-center gap-1 2xl:gap-2">
                            {NAV.map((item) => (
                                <li key={item.label}>
                                    {item.groups
                                        ? <NavDropdown item={item} active={item.match.some((m) => pathname.startsWith(m))} pathname={pathname} />
                                        : <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={`dl-nav__link ${isActive(item.href) ? "is-active" : ""}`}>{item.label}</Link>}
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="ms-auto hidden shrink-0 items-center gap-5 lg:flex xl:ms-4">
                        <a href={site.phoneHref} className="flex items-center gap-2 [font-size:var(--t-control)] font-[650] text-[var(--ink)] hover:text-[var(--accent)]" aria-label={`Call ${site.phoneDisplay}`}>
                            <Phone size={16} className="shrink-0 text-[var(--accent)]" />
                            <span className="hidden min-[1400px]:inline">{site.phoneDisplay}</span>
                        </a>
                        <span className="h-6 w-px bg-[var(--border)]" aria-hidden />
                        <CtaButton className="inline-flex h-11 items-center rounded-[var(--r-control)] bg-[var(--accent)] px-4 text-[0.875rem] font-[700] text-white transition-colors hover:bg-[var(--accent-hover)]" icon={false}>
                            Book a Roof Audit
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

// Desktop dropdown (disclosure pattern): opens on click or hover, closes on Escape,
// outside click, focus leaving the panel, or navigation.
function NavDropdown({ item, active, pathname }) {
    const [open, setOpen] = useState(false)
    const ref = useRef(null)
    const timer = useRef(null)
    useEffect(() => setOpen(false), [pathname])
    useEffect(() => {
        if (!open) return
        const onDoc = (e) => { if (!ref.current?.contains(e.target)) setOpen(false) }
        const onKey = (e) => { if (e.key === "Escape") { setOpen(false); ref.current?.querySelector("button")?.focus() } }
        document.addEventListener("pointerdown", onDoc)
        document.addEventListener("keydown", onKey)
        return () => { document.removeEventListener("pointerdown", onDoc); document.removeEventListener("keydown", onKey) }
    }, [open])
    const enter = () => { clearTimeout(timer.current); setOpen(true) }
    const leave = () => { timer.current = setTimeout(() => setOpen(false), 150) }
    const id = `nav-${item.label.toLowerCase()}`
    const wide = item.groups.length > 1
    return (
        <div ref={ref} className="relative" onMouseEnter={enter} onMouseLeave={leave}
            onBlur={(e) => { if (!ref.current?.contains(e.relatedTarget)) setOpen(false) }}>
            <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)} className={`dl-nav__link ${active ? "is-active" : ""}`}>
                {item.label}<ChevronDown size={15} aria-hidden className={`transition-transform ${open ? "rotate-180" : ""}`} />
            </button>
            <div id={id} hidden={!open} className={`dl-nav__panel ${wide ? "is-wide" : ""}`}>
                {item.groups.map((g) => (
                    <div key={g.title}>
                        <p className="dl-nav__heading">{g.title}</p>
                        <ul>
                            {g.items.map((l) => (
                                <li key={l.href}><Link href={l.href} aria-current={pathname === l.href ? "page" : undefined} className="dl-nav__item">{l.label}</Link></li>
                            ))}
                        </ul>
                        {g.href && <Link href={g.href} className="dl-nav__all">{g.all} <ArrowRight size={14} aria-hidden /></Link>}
                    </div>
                ))}
            </div>
        </div>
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
                        {NAV.map((item) => item.groups ? (
                            <li key={item.label}>
                                <details className="dl-mnav">
                                    <summary className={row}>{item.label}<ChevronDown size={18} aria-hidden className="dl-mnav__chev ms-auto" /></summary>
                                    <div className="pb-3">
                                        {item.groups.map((g) => (
                                            <div key={g.title} className="mt-2">
                                                <p className="dl-nav__heading">{g.title}</p>
                                                <ul>
                                                    {g.items.map((l) => <li key={l.href}><Link href={l.href} onClick={onClose} className="flex min-h-[44px] items-center text-[1rem] text-[var(--ink)] hover:text-[var(--accent)]">{l.label}</Link></li>)}
                                                    {g.href && <li><Link href={g.href} onClick={onClose} className="flex min-h-[44px] items-center gap-1.5 text-[1rem] font-[700] text-[var(--accent-text)]">{g.all} <ArrowRight size={15} aria-hidden /></Link></li>}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                </details>
                            </li>
                        ) : (
                            <li key={item.href}><Link href={item.href} onClick={onClose} className={row}>{item.label}</Link></li>
                        ))}
                    </ul>
                </nav>

                <div className="shrink-0 space-y-3 px-6 pb-8 pt-2">
                    <CtaButton className="dl-btn dl-btn--amber w-full" icon={false}>Book a Roof Audit</CtaButton>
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

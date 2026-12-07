'use client'
import Link from "next/link"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { Menu, X, ChevronDown, Phone } from "lucide-react"
import { NAV } from "./nav"
import Logo from "./Logo"
import { site } from "@/lib/site"
import { useIntake } from "./IntakeContext"

// Azzle Header_03: logo left, menu centre, outline + solid pill buttons right, off-canvas menu on mobile.
export default function Header() {
    const [open, setOpen] = useState(false)
    const [sub, setSub] = useState(null)
    const { openIntake } = useIntake()
    const pathname = usePathname()
    const close = () => { setOpen(false); setSub(null) }
    useEffect(close, [pathname])
    useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = "" } }, [open])

    return (
        <header className="dl-header">
            <div className="global-container">
                <div className="flex items-center justify-between gap-x-6">
                    <Logo />
                    <nav aria-label="Main" className="hidden xl:block">
                        <ul className="dl-nav m-0 flex list-none items-center gap-x-7 p-0">
                            {NAV.map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className="inline-flex items-center gap-1">
                                        {item.label}{item.children && <ChevronDown size={15} aria-hidden="true" />}
                                    </Link>
                                    {item.children && (
                                        <div className="dl-drop">
                                            {item.children.map((c) => <Link key={c.href} href={c.href}>{c.label}</Link>)}
                                        </div>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className="flex items-center gap-3 py-4 xl:py-0">
                        <a href={site.phoneHref} className="dl-btn dl-btn--outline hidden whitespace-nowrap lg:inline-flex">{site.phoneDisplay}</a>
                        <button type="button" className="dl-btn dl-btn--dark hidden whitespace-nowrap lg:inline-flex" onClick={openIntake}>Request Site Audit</button>
                        <button type="button" className="grid h-11 w-11 place-items-center rounded-full border-2 border-slate text-slate xl:hidden" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
                            <Menu size={20} aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </div>

            {open && (
                <div className="fixed inset-0 z-[200] xl:hidden" role="dialog" aria-modal="true" aria-label="Menu">
                    <div className="absolute inset-0 bg-slate/60" onClick={close}></div>
                    <div className="absolute inset-y-0 right-0 flex w-full max-w-[400px] flex-col overflow-y-auto bg-concrete p-6">
                        <div className="mb-6 flex items-center justify-between">
                            <Logo />
                            <button type="button" className="grid h-11 w-11 place-items-center rounded-full border-2 border-slate text-slate" aria-label="Close menu" onClick={close}><X size={20} aria-hidden="true" /></button>
                        </div>
                        <ul className="m-0 list-none p-0">
                            {NAV.map((item) => (
                                <li key={item.label} className="border-b border-steel">
                                    {item.children ? (
                                        <>
                                            <button type="button" className="flex w-full items-center justify-between py-4 text-left font-display text-[20px] font-bold text-slate" aria-expanded={sub === item.label} onClick={() => setSub(sub === item.label ? null : item.label)}>
                                                {item.label}<ChevronDown size={20} className={`transition-transform ${sub === item.label ? "rotate-180" : ""}`} aria-hidden="true" />
                                            </button>
                                            {sub === item.label && (
                                                <div className="flex flex-col pb-4">
                                                    <Link href={item.href} className="py-2 text-[16px] font-semibold text-amber-dark">All {item.label.toLowerCase()}</Link>
                                                    {item.children.map((c) => <Link key={c.href} href={c.href} className="py-2 text-[16px] text-slate">{c.label}</Link>)}
                                                </div>
                                            )}
                                        </>
                                    ) : (
                                        <Link href={item.href} className="block py-4 font-display text-[20px] font-bold text-slate">{item.label}</Link>
                                    )}
                                </li>
                            ))}
                        </ul>
                        <div className="mt-8 flex flex-col gap-3">
                            <a href={site.phoneHref} className="dl-btn dl-btn--outline w-full"><Phone size={17} aria-hidden="true" /> Call {site.phoneDisplay}</a>
                            <button type="button" className="dl-btn dl-btn--amber w-full" onClick={() => { close(); openIntake() }}>Request Site Audit</button>
                        </div>
                    </div>
                </div>
            )}
        </header>
    )
}

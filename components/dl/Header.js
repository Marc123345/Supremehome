'use client'
import Link from "next/link"
import { useState } from "react"
import { NAV } from "./nav"
import Logo from "./Logo"
import { site } from "@/lib/site"
import { useIntake } from "./IntakeContext"

// Built on the Topfloor main-menu-two header (template CSS drives the dropdowns).
export default function Header() {
    const [open, setOpen] = useState(false)
    const [sub, setSub] = useState(null)
    const { openIntake } = useIntake()
    const close = () => { setOpen(false); setSub(null) }
    return (
        <>
            <header className="dl-header main-menu main-menu-two">
                <div className="container">
                    <div className="dl-header__inner">
                        <Logo />
                        <nav aria-label="Main">
                            <ul className="main-menu__list dl-menu">
                                {NAV.map((item) => (
                                    <li key={item.label} className={item.children ? "dropdown" : undefined}>
                                        <Link href={item.href}>{item.label}</Link>
                                        {item.children && (
                                            <ul>
                                                {item.children.map((c) => (
                                                    <li key={c.href}><Link href={c.href}>{c.label}</Link></li>
                                                ))}
                                            </ul>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </nav>
                        <div className="dl-header__cta">
                            <a href={site.phoneHref} className="dl-header__phone">{site.phoneDisplay}</a>
                            <button type="button" className="dl-btn dl-btn--amber" onClick={openIntake}>Request Site Audit</button>
                        </div>
                        <button type="button" className="dl-burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
                            <i className="fa fa-bars" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>
            </header>

            <div className={`dl-drawer ${open ? "is-open" : ""}`} role="dialog" aria-modal="true" aria-label="Menu" hidden={!open}>
                <div className="dl-drawer__scrim" onClick={close}></div>
                <div className="dl-drawer__panel">
                    <button type="button" className="dl-drawer__close" aria-label="Close menu" onClick={close}><i className="fa fa-times" aria-hidden="true"></i></button>
                    <Logo light />
                    {NAV.map((item) => (
                        <div key={item.label}>
                            {item.children ? (
                                <>
                                    <h4>
                                        <button type="button" className="dl-drawer__group" aria-expanded={sub === item.label} onClick={() => setSub(sub === item.label ? null : item.label)}>
                                            {item.label}<span aria-hidden="true">{sub === item.label ? "–" : "+"}</span>
                                        </button>
                                    </h4>
                                    {sub === item.label && (
                                        <div>
                                            <Link href={item.href} onClick={close}>All {item.label.toLowerCase()}</Link>
                                            {item.children.map((c) => <Link key={c.href} href={c.href} onClick={close}>{c.label}</Link>)}
                                        </div>
                                    )}
                                </>
                            ) : (
                                <h4><Link href={item.href} onClick={close} className="dl-drawer__single">{item.label}</Link></h4>
                            )}
                        </div>
                    ))}
                    <div style={{ marginTop: 28 }}>
                        <a href={site.phoneHref} className="dl-btn dl-btn--ghost" style={{ width: "100%", justifyContent: "center", marginBottom: 10 }}>Call {site.phoneDisplay}</a>
                        <button type="button" className="dl-btn dl-btn--amber" style={{ width: "100%", justifyContent: "center" }} onClick={() => { close(); openIntake() }}>Request Site Audit</button>
                    </div>
                </div>
            </div>
        </>
    )
}

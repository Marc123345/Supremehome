'use client'
import { useEffect } from "react"
import { usePathname } from "next/navigation"

// Site-wide motion layer. Desktop only (>=1024px) and only when the visitor has not asked
// for reduced motion; phones stay still (mobile-edge-to-edge rule). Content is fully visible
// without JS: elements are only hidden if they start below the fold after this runs.
//
//  - Scroll reveal: section heads, cards, index rows, process steps, trust items, [data-reveal]
//  - Count-up: any element with data-count="<number>" (server renders the final value)
//  - Process spine connectors draw in as each step is revealed (CSS)
//  - Reading progress bar under the header
const QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)"
const TARGETS = [
    ".dl-sec .dl-eyebrow", ".dl-sec .dl-h2", ".dl-card", ".dl-index > li", ".dl-linklist > li", ".dl-spine > li", ".dl-proc",
    ".dl-trust__item", ".dl-faq", ".dl-table-wrap", ".dl-form", ".dl-calc", "[data-reveal]",
].join(",")

function countUp(el) {
    const end = Number(el.dataset.count)
    if (!Number.isFinite(end) || el.dataset.counted) return
    el.dataset.counted = "1"
    const dur = 1100
    const t0 = performance.now()
    const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur)
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US")
        if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
}

export default function Motion() {
    const pathname = usePathname()

    useEffect(() => {
        const mq = window.matchMedia(QUERY)
        if (!mq.matches) return
        const root = document.documentElement
        root.classList.add("motion-on")

        const io = new IntersectionObserver((entries) => {
            for (const e of entries) {
                if (!e.isIntersecting) continue
                e.target.classList.add("rv-in")
                e.target.querySelectorAll?.("[data-count]").forEach(countUp)
                if (e.target.dataset.count) countUp(e.target)
                io.unobserve(e.target)
            }
        }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 })

        const fold = window.innerHeight
        const groups = new Map()
        document.querySelectorAll(TARGETS).forEach((el) => {
            if (el.getBoundingClientRect().top < fold * 0.92) return // already on screen: leave alone
            const i = groups.get(el.parentElement) ?? 0
            groups.set(el.parentElement, i + 1)
            el.style.setProperty("--rv-delay", `${Math.min(i, 5) * 70}ms`)
            el.classList.add("rv")
            io.observe(el)
        })
        // Count-ups that are already visible (hero) run on load.
        document.querySelectorAll("[data-count]").forEach((el) => {
            if (el.getBoundingClientRect().top < fold) countUp(el)
            else if (!el.closest(".rv")) io.observe(el)
        })

        const bar = document.getElementById("dl-progress")
        let raf = 0
        const onScroll = () => {
            cancelAnimationFrame(raf)
            raf = requestAnimationFrame(() => {
                const max = document.documentElement.scrollHeight - window.innerHeight
                bar?.style.setProperty("--p", max > 0 ? String(window.scrollY / max) : "0")
            })
        }
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })

        return () => {
            io.disconnect()
            window.removeEventListener("scroll", onScroll)
            document.querySelectorAll(".rv").forEach((el) => el.classList.remove("rv", "rv-in"))
        }
    }, [pathname])

    return <div id="dl-progress" aria-hidden="true" />
}

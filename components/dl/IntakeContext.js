'use client'
import { createContext, useContext, useEffect, useState } from "react"
import IntakeForm from "./IntakeForm"

const Ctx = createContext({ openIntake: () => {} })
export const useIntake = () => useContext(Ctx)

export function IntakeProvider({ children }) {
    const [open, setOpen] = useState(false)
    useEffect(() => {
        if (!open) return
        const onKey = (e) => e.key === "Escape" && setOpen(false)
        document.addEventListener("keydown", onKey)
        document.body.style.overflow = "hidden"
        return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = "" }
    }, [open])
    return (
        <Ctx.Provider value={{ openIntake: () => setOpen(true) }}>
            {children}
            {open && (
                <div className="dl-modal" role="dialog" aria-modal="true" aria-labelledby="intake-title">
                    <div className="dl-modal__scrim" onClick={() => setOpen(false)}></div>
                    <div className="dl-modal__box">
                        <button type="button" className="dl-modal__close" aria-label="Close" onClick={() => setOpen(false)}>×</button>
                        <IntakeForm titleId="intake-title" autoFocus />
                    </div>
                </div>
            )}
        </Ctx.Provider>
    )
}

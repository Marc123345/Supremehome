import { Inter } from "next/font/google"

// One family for the whole site (Ridgeline reference, Dec 2026): Inter for headings,
// body, labels and figures. The old Bebas/Manrope/JetBrains variables now all point at
// Inter in styles/globals.css, so nothing that still names them falls back to another face.
export const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" })

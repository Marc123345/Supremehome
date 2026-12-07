import { Bebas_Neue, Manrope, JetBrains_Mono } from "next/font/google"

// Supremehome's pairing (Bebas Neue display, Manrope body). JetBrains Mono stays from the
// spec for ASTM ratings, mil thicknesses and other engineering figures.
export const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas", display: "swap" })
export const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" })
export const jetbrainsMono = JetBrains_Mono({ weight: ["400", "600"], subsets: ["latin"], variable: "--font-mono-face", display: "swap" })

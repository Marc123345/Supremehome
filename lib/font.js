import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'

// Body copy (template variable --topfloor-font)
export const inter = Inter({
    subsets: ['latin'],
    variable: "--topfloor-font",
    display: 'swap',
})
// Headings (template variable --topfloor-font-two)
export const spaceGrotesk = Space_Grotesk({
    weight: ['500', '600', '700'],
    subsets: ['latin'],
    variable: "--topfloor-font-two",
    display: 'swap',
})
// ASTM ratings, metrics, code parameters
export const jetbrainsMono = JetBrains_Mono({
    weight: ['400', '600'],
    subsets: ['latin'],
    variable: "--dl-mono",
    display: 'swap',
})

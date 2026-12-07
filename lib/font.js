import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'

// Azzle pairs a display face with Inter body copy; the spec's Space Grotesk takes the display role.
export const inter = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' })
export const spaceGrotesk = Space_Grotesk({ weight: ['500', '600', '700'], subsets: ['latin'], variable: '--font-display', display: 'swap' })
export const jetbrainsMono = JetBrains_Mono({ weight: ['400', '600'], subsets: ['latin'], variable: '--font-mono', display: 'swap' })

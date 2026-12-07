import "@/styles/globals.css"
import { bebas, manrope, jetbrainsMono } from "@/lib/font"
import { site } from "@/lib/site"
import Header from "@/components/dl/Header"
import Footer from "@/components/dl/Footer"
import StickyBar from "@/components/dl/StickyBar"
import Motion from "@/components/dl/Motion"
import { IntakeProvider } from "@/components/dl/IntakeContext"

export const metadata = {
    metadataBase: new URL(site.url),
    title: { default: "Commercial Roof Coating Illinois | Drylanders Roofing & Tuckpointing", template: "%s" },
    description: "Fluid-applied commercial and industrial roof restoration across Illinois: silicone, acrylic and polyurethane systems, infrared moisture surveys and core-cut verification before any coating.",
    robots: site.launched ? undefined : { index: false, follow: true },
    formatDetection: { telephone: false },
}

export const viewport = { themeColor: "#0F172A", width: "device-width", initialScale: 1 }

export default function RootLayout({ children }) {
    return (
        <html lang="en-US" className={`${bebas.variable} ${manrope.variable} ${jetbrainsMono.variable}`}>
            <body className="antialiased">
                <IntakeProvider>
                    <a href="#main" className="skip-link">Skip to content</a>
                    <Header />
                    <main id="main">{children}</main>
                    <Footer />
                    <StickyBar />
                    <Motion />
                </IntakeProvider>
            </body>
        </html>
    )
}

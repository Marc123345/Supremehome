import "@/public/assets/css/topfloor.css"
import "@/public/assets/css/dl.css"
import { inter, spaceGrotesk, jetbrainsMono } from "@/lib/font"
import { site } from "@/lib/site"
import Header from "@/components/dl/Header"
import Footer from "@/components/dl/Footer"
import StickyBar from "@/components/dl/StickyBar"
import { IntakeProvider } from "@/components/dl/IntakeContext"

export const metadata = {
    metadataBase: new URL(site.url),
    title: { default: "Commercial Roof Coating Illinois | Drylanders Roofing & Tuckpointing", template: "%s" },
    description: "Fluid-applied commercial and industrial roof restoration across Illinois: silicone, acrylic and polyurethane systems, infrared moisture surveys and 10- to 20-year manufacturer NDL warranties.",
    robots: site.launched ? undefined : { index: false, follow: true },
    formatDetection: { telephone: false },
}

export const viewport = { themeColor: "#0F172A", width: "device-width", initialScale: 1 }

export default function RootLayout({ children }) {
    return (
        <html lang="en-US" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
            <body>
                <IntakeProvider>
                    <a href="#main" className="sr-only">Skip to content</a>
                    <div className="page-wrapper">
                        <Header />
                        <main id="main">{children}</main>
                        <Footer />
                    </div>
                    <StickyBar />
                </IntakeProvider>
            </body>
        </html>
    )
}

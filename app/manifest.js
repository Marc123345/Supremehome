import { site } from "@/lib/site"

export default function manifest() {
    return {
        name: site.name,
        short_name: "Drylanders",
        description: "Commercial roof coating and restoration across Illinois.",
        start_url: "/",
        display: "browser",
        background_color: "#0F172A",
        theme_color: "#0F172A",
        icons: [
            { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
            { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
            { src: "/brand/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
    }
}

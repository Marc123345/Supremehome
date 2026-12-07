/** @type {import('next').NextConfig} */
const nextConfig = {
    trailingSlash: true,
    poweredByHeader: false,
    // Case studies were replaced by the blog (Dec 2026).
    async redirects() {
        return [
            { source: "/case-studies", destination: "/blog/", permanent: true },
            { source: "/case-studies/:slug*", destination: "/blog/", permanent: true },
        ]
    },
}
module.exports = nextConfig

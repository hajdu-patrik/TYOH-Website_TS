/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Keep `next dev` from writing an AGENTS.md into the repo; since 16.5 this takes both switches.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        // The page artwork is requested with a ?v= version (styles/index.css, pages/index.tsx).
        source: "/:file(artwork|artworkmobile):ext(\\.avif|\\.webp)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // These keep a fixed name (no content hash), so they are cached for a day and then revalidated.
        source: "/:file(favicon\\.ico|icon-192\\.png|apple-touch-icon\\.png|tyohfav\\.png|og-image\\.jpg)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

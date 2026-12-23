/** @type {import("next").NextConfig} */
const isDev = process.env.NODE_ENV === 'development';

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "form-action 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://app.cal.com https://booking.brandbase.in https://static.cloudflareinsights.com https://*.clarity.ms`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://fonts.gstatic.com",
  "connect-src 'self' https://booking.brandbase.in https://static.cloudflareinsights.com https://*.clarity.ms https://*.bing.com",
  "frame-src 'self' https://app.cal.com https://booking.brandbase.in",
  isDev ? "" : "upgrade-insecure-requests",
].filter(Boolean).join("; ");

const nextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ["@tabler/icons-react"],
    scrollRestoration: true,
    optimizeCss: true,
    optimizeServerReact: true,
    agentUpgrade: "security",
    // Two root layouts (app/(site) and app/(legacy)) need a global 404.
    globalNotFound: true,
  },
  turbopack: {
    root: process.cwd(),
    resolveAlias: {
      "next/dist/build/polyfills/polyfill-module": "./lib/empty-polyfill.js",
      "next/dist/build/polyfills/polyfill-module.js": "./lib/empty-polyfill.js",
      "../build/polyfills/polyfill-module": "./lib/empty-polyfill.js",
      "../build/polyfills/polyfill-module.js": "./lib/empty-polyfill.js",
    },
  },
  webpack(config) {
    config.resolve.alias["next/dist/build/polyfills/polyfill-module"] = require.resolve("./lib/empty-polyfill.js");
    return config;
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    // All quality values used across the codebase must be listed here.
    qualities: [40, 55, 70, 75],
    // Steps close enough together that a phone never fetches a picture much larger than it shows.
    deviceSizes: [384, 512, 640, 750, 828, 1080, 1200, 1600, 1920],
    imageSizes: [64, 128, 192, 256, 320],
    unoptimized: false,
    localPatterns: [
      {
        pathname: "/**",
      },
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
    ],
  },
  trailingSlash: false,
  compress: true,
  async redirects() {
    return [
      // The blog, education system and standalone process page are retired: old links land on the homepage.
      { source: "/blog", destination: "/", permanent: true },
      { source: "/blog/:slug*", destination: "/", permanent: true },
      { source: "/management-solutions/health", destination: "/medbase", permanent: true },
      { source: "/management-solutions/food-hospitality", destination: "/foodbase", permanent: true },
      { source: "/management-solutions/education", destination: "/", permanent: true },
      { source: "/management-solutions", destination: "/", permanent: true },
      // The pitch decks are retired, page and PDFs.
      { source: "/pitchdecks", destination: "/", permanent: true },
      { source: "/pitchdeck/:path*", destination: "/", permanent: true },
      { source: "/documents/pitchdecks/:path*", destination: "/", permanent: true },
      { source: "/process", destination: "/#process", permanent: true },
      // Files moved during the public/ reorganisation: keep old shared links working.
      { source: "/og-image.png", destination: "/images/og/home.png", permanent: true },
      { source: "/og-counter.png", destination: "/images/og/home.png", permanent: true },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.brandbase.in",
          },
        ],
        destination: "https://brandbase.in/:path*",
        permanent: true,
      },
      {
        source: "/growth-solutions",
        destination: "/growth-solutions/brand-management",
        permanent: true,
      },
      {
        source: "/social-media",
        destination: "/growth",
        permanent: true,
      },
      {
        source: "/brand-management",
        destination: "/growth-solutions/brand-management",
        permanent: true,
      },
      {
        source: "/growth-solutions/social-media",
        destination: "/growth",
        permanent: true,
      },
      {
        source: "/social-media-growth/:path*",
        destination: "/growth",
        permanent: true,
      },
      {
        source: "/digital-marketing/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/operating-systems/health",
        destination: "/medbase",
        permanent: true,
      },
      {
        source: "/operating-systems/food-hospitality",
        destination: "/foodbase",
        permanent: true,
      },
      {
        source: "/operating-systems/education",
        destination: "/",
        permanent: true,
      },
      {
        source: "/operating-systems/:slug*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/website-solutions",
        destination: "/website-solutions/custom-web-design",
        permanent: true,
      },
      {
        source: "/website-solutions/website-redesign",
        destination: "/website-solutions/custom-web-design",
        permanent: true,
      },
      {
        source: "/",
        has: [
          {
            type: "host",
            value: "booking.brandbase.in",
          },
        ],
        destination: "/new/",
        permanent: true,
      },
    ];
  },
  async headers() {
    const staticAssetHeaders = [
      {
        source: "/:path*\\.(jpg|jpeg|png|webp|avif|svg|ico|js|css|woff2|woff)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/fonts/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];

    return [
      // In dev, chunk names repeat across edits: caching them as immutable serves stale code.
      ...(isDev ? [] : staticAssetHeaders),
      {
        source: "/api/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/.well-known/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/pricing",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, follow",
          },
        ],
      },
      {
        source: "/pricing.md",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/calc",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/llms.txt",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, follow",
          },
        ],
      },
      {
        source: "/llms-full.txt",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, follow",
          },
        ],
      },
      {
        source: "/humans.txt",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/.well-known/api-catalog",
        headers: [
          {
            key: "Content-Type",
            value: "application/linkset+json; charset=utf-8",
          },
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          {
            key: "Link",
            value: '</.well-known/api-catalog>; rel="api-catalog", </llms.txt>; rel="describedby"; type="text/markdown", </llms-full.txt>; rel="alternate"; type="text/markdown"',
          },
          {
            key: "Content-Security-Policy",
            value: contentSecurityPolicy,
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;

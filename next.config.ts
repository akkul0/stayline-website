import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { API_URL } from "./src/lib/api-url";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const isDev = process.env.NODE_ENV !== "production";

// Demo randevuları için StayLine API'sinin kökeni (CSP connect-src)
const apiOrigin = new URL(API_URL).origin;

// Pragmatic CSP for a static marketing site. 'unsafe-inline' on styles is needed
// by Tailwind + next-themes inline theme script and Framer Motion's inline styles.
// 'unsafe-eval' is only needed by Next's dev runtime (HMR).
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  // Demo randevu formu StayLine API'sine bağlanır
  `connect-src 'self' ${apiOrigin}${isDev ? " ws: http://localhost:*" : ""}`,
].join("; ");

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // No runtime image optimizer (sharp is intentionally disabled in pnpm-workspace.yaml).
  // The only raster is the pre-sized logo + static OG images, so optimization buys
  // nothing and would otherwise hang/fail in dev and on managed Node.js hosting.
  images: { unoptimized: true },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default withNextIntl(nextConfig);

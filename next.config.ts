import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// Uygulama tamamen tarayıcıda çalışır. Dışarıya yalnızca Google Fonts ve GitHub içe aktarma için gidilir.
const contentSecurityPolicy = [
  "default-src 'self'",
  // Next.js satır içi betikler kullanır; geliştirmede hızlı yenileme için eval gerekir.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob:",
  // html-to-image dışa aktarırken font CSS'ini indirir; GitHub/Gist içe aktarma için API adresleri.
  `connect-src 'self' data: blob: https://fonts.googleapis.com https://fonts.gstatic.com https://api.github.com https://raw.githubusercontent.com https://gist.githubusercontent.com${isDev ? " ws: wss:" : ""}`,
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const securityHeaders = [
  // Mindig HTTPS-t használjon a böngésző (2 év). Az aldomainekre (pl. statisztika.bdsystem.hu) nem vonatkozik.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  // Más oldal ne ágyazhassa be iframe-be (clickjacking ellen)
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; upgrade-insecure-requests" },
  // Ne találgassa a böngésző a fájltípust
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Más oldalakra csak a domain menjen át, a teljes URL ne
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Nem használt böngészős képességek letiltása
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" }
];

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  }
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/our-approach", destination: "/why-us", permanent: true },
      { source: "/areas", destination: "/contact", permanent: true },
      { source: "/areas/:path*", destination: "/contact", permanent: true },
      { source: "/locations", destination: "/contact", permanent: true },
      { source: "/services/soft-services", destination: "/services/cleaning", permanent: true },
      { source: "/services/integrated-fm", destination: "/services/integrated-facilities-management", permanent: true },
      { source: "/sectors", destination: "/services", permanent: true },
      { source: "/sectors/:slug", destination: "/services", permanent: true },
      { source: "/accreditations", destination: "/about", permanent: true },
      { source: "/case-studies", destination: "/about", permanent: true },
      { source: "/blog", destination: "/insights", permanent: true },
      {
        source: "/blog/writing-a-cleaning-specification",
        destination: "/insights/writing-a-cleaning-specification-that-survives-audit",
        permanent: true,
      },
      {
        source: "/:section(blog|insights)/keyholding-and-alarm-response",
        destination: "/services/security",
        permanent: true,
      },
      { source: "/blog/:slug", destination: "/insights/:slug", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/careers", destination: "/vacancies", permanent: true },
      { source: "/csr", destination: "/resources", permanent: true },
      { source: "/esg", destination: "/resources", permanent: true },
      { source: "/service", destination: "/services", permanent: true },
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/terms", destination: "/terms-and-conditions", permanent: true },
      { source: "/fm-glossary", destination: "/services/hard-fm", permanent: true },
      {
        source: "/services/vacant-property",
        destination: "/services/vacant-property-management",
        permanent: true,
      },
      {
        source: "/consultancy-services",
        destination: "/services/consultancy",
        permanent: true,
      },
      { source: "/services/security-systems", destination: "/services/security", permanent: true },
      { source: "/services/security/:path+", destination: "/services/security", permanent: true },
      { source: "/services/front-of-house", destination: "/services", permanent: true },
      { source: "/services/reception-concierge", destination: "/services", permanent: true },
      { source: "/services/reception-concierge/:path*", destination: "/services", permanent: true },
      { source: "/services/cleaning/:path+", destination: "/services/cleaning", permanent: true },
    ];
  },
};

export default nextConfig;

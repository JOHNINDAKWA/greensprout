import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/docs/greensprout-hydroseeding-company-profile.pdf", headers: [{ key: "Content-Disposition", value: 'attachment; filename="GreenSprout-Hydroseeding-Ltd-Company-Profile.pdf"' }] },
{ source: "/docs/greensprout-investment-brief.pdf", headers: [{ key: "X-Robots-Tag", value: "noindex, noarchive" }] }];
  },
  images: {
    formats: ["image/webp"],
    minimumCacheTTL: 86400,
  },
};

export default nextConfig;

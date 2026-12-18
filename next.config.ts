import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The W MIL! page used to live at /w-mil; keep old links working.
      { source: "/w-mil", destination: "/wmil", permanent: true },
    ];
  },
};

export default nextConfig;

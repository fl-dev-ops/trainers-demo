import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Daniele's page moved from /johnny-daniele to /daniele-ponzo (1 Dec 2026); old links keep working.
  async redirects() {
    return [
      { source: "/johnny-daniele", destination: "/daniele-ponzo", permanent: false },
      { source: "/johnny-daniele/live", destination: "/daniele-ponzo/live", permanent: false },
    ];
  },
};

export default nextConfig;

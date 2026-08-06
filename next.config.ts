import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.corporatefinanceinstitute.com',
      },
      {
        protocol: 'https',
        hostname: 'www.paymentsjournal.com',
      },
      {
        protocol: 'https',
        hostname: 'encrypted-tbn0.gstatic.com',
      },
      {
        protocol: 'https',
        hostname: 'community.nasscom.in',
      },
      {
        protocol: 'https',
        hostname: 'cdn1.expresscomputer.in',
      },
      {
        protocol: 'https',
        hostname: 'static.toiimg.com',
      },
      {
        protocol: 'https',
        hostname: 'thumbs.dreamstime.com',
      },
      {
        protocol: 'https',
        hostname: 'assets.bizclikmedia.net',
      },
      {
        protocol: 'https',
        hostname: 'www.truesence.com',
      },
      {
        protocol: 'https',
        hostname: 'www.livemint.com',
      },
    ],
  },
};

export default nextConfig;

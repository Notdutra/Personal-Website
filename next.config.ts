import type { NextConfig } from 'next';
import bundleAnalyzer from '@next/bundle-analyzer';

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: true,

  // Preserve old bookmarks after retiring the standalone section pages.
  async redirects() {
    return [
      { source: '/Home/', destination: '/', permanent: true },
      { source: '/About/', destination: '/#about', permanent: true },
      { source: '/Skills/', destination: '/#skills', permanent: true },
      { source: '/Projects/', destination: '/#projects', permanent: true },
      { source: '/Contact/', destination: '/#contact', permanent: true },
    ];
  },

  // Image optimizations
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'notdutra.dev',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  // Performance optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

  experimental: {
    scrollRestoration: true,
  },

  // Headers for better caching
  async headers() {
    return [
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/fonts/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);

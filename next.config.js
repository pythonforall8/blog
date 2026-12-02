/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    domains: ['images.pexels.com'],
  },
  transpilePackages: ['framer-motion'],
  experimental: {
    esmExternals: 'loose',
  },
  async headers() {
    return [
      {
        // Static images are not fingerprinted; without this the CDN revalidates
        // against the origin on every request (Fast Origin Transfer).
        source: '/:all*(svg|jpg|jpeg|png|gif|webp|ico)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' },
        ],
      },
      {
        // API data comes from files shipped with the site: cache at the CDN so
        // repeat and bot requests never run a function.
        source: '/api/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, s-maxage=3600, stale-while-revalidate=86400' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;

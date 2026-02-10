/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      // Shop Zone rewrites
      {
        source: '/shop',
        destination: 'http://localhost:3001/shop'
      },
      {
        source: '/shop/:path*',
        destination: 'http://localhost:3001/shop/:path*'
      },
      // Account Zone rewrites
      {
        source: '/account',
        destination: 'http://localhost:3002/account'
      },
      {
        source: '/account/:path*',
        destination: 'http://localhost:3002/account/:path*'
      },
      // Support Zone rewrites
      {
        source: '/support',
        destination: 'http://localhost:3003/support'
      },
      {
        source: '/support/:path*',
        destination: 'http://localhost:3003/support/:path*'
      }
    ];
  }
};

module.exports = nextConfig;

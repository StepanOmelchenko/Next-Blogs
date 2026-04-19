import type { NextConfig } from 'next';

import { resolve } from 'path';

const nextConfig: NextConfig = {
  // Add empty turbopack config to satisfy Next.js
  turbopack: {},
  // redirects
  async redirects() {
    return [
      {
        source: '/',
        destination: '/home',
        permanent: false, // true = 308 (постоянный), false = 307 (временный)
      },
    ];
  },
};

export default nextConfig;

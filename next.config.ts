import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  output: 'standalone',
  trailingSlash: true,
  images: { unoptimized: true },
  async rewrites() {
    const cms = process.env.CMS_PROXY_URL?.replace(/\/$/, '');
    if (!cms) return [];
    return [
      { source: '/admin/:path*', destination: `${cms}/admin/:path*` },
      { source: '/api/admin/:path*', destination: `${cms}/api/admin/:path*` },
      { source: '/api/auth/:path*', destination: `${cms}/api/auth/:path*` },
      { source: '/uploads/:path*', destination: `${cms}/uploads/:path*` },
    ];
  },
};

export default function config(phase: string): NextConfig {
  return {
    ...nextConfig,
    // Keep production builds from overwriting a running dev server's modules.
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
  };
}

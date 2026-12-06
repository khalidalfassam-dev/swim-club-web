/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // With STATIC_EXPORT=1, `next build` writes a static copy of the site to out/ (used to publish it as a Claude artifact).
  ...(process.env.STATIC_EXPORT ? { output: 'export', distDir: '.next-export' } : {}),
  eslint: { ignoreDuringBuilds: true }
};

export default nextConfig;

import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    'local-origin.dev',
    '*.local-origin.dev',
    '10.15.*.*',       // 加上這一行
    'localhost',          // 若用 localhost 開發也可以加上
  ],
};

export default nextConfig;

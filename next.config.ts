import type { NextConfig } from 'next';

// Fica no ambiente para que todos os processos do build usem o mesmo valor.
process.env.GAMECENTER_BUILD_ID ??= Date.now().toString(36);

const nextConfig: NextConfig = {
  reactStrictMode: true,
  env: { NEXT_PUBLIC_BUILD_ID: process.env.GAMECENTER_BUILD_ID },
};

export default nextConfig;

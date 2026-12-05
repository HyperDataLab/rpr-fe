import path from 'node:path';

/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV === 'development';
const nextConfig = {
  transpilePackages: ['@hyperdata/design-system'],
  distDir: isDev ? '.next-dev' : '.next',
  webpack(config, { isServer }) {
    if (isServer) {
      // Firestore's Node build (gRPC + protobufjs) generates code with `new Function`,
      // which Cloudflare Workers forbid. The app only talks to Firestore from the
      // browser, so server bundles use the browser (fetch/WebChannel) build instead.
      config.resolve.alias = {
        ...config.resolve.alias,
        '@firebase/firestore$': path.resolve(process.cwd(), 'node_modules/@firebase/firestore/dist/index.esm.js'),
      };
    }
    return config;
  },
};
// Next.js configuration - refreshed
export default nextConfig;

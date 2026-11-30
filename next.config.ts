import type {NextConfig} from 'next';

const appUrlHostname = (() => {
  try {
    return process.env.APP_URL ? new URL(process.env.APP_URL).hostname : null;
  } catch {
    return null;
  }
})();

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: [
    '*.run.app',
    '*.asia-east1.run.app',
    '*.us-central1.run.app',
    '*.europe-west1.run.app',
    '*.a.run.app',
    '*.googleusercontent.com',
    '*.google.com',
    'localhost',
    '127.0.0.1',
    ...(appUrlHostname ? [appUrlHostname] : []),
  ],
  turbopack: {},
  experimental: {
    optimizePackageImports: ['lucide-react', 'motion', 'gsap'],
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow access to remote image placeholder.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**', // This allows any path under the hostname
      },
    ],
  },
  output: 'standalone',
  transpilePackages: ['motion'],
  webpack: (config, {dev}) => {
    if (dev) {
      config.devtool = false;
    }
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;

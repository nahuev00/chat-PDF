/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      // Tip: A veces Google cambia de lh3 a lh4, lh5, etc.
      // Puedes usar un comodín para cubrir todos:
      {
        protocol: "https",
        hostname: "*.googleusercontent.com",
      },
    ],
  },
  transpilePackages: [
    "@kinde-oss/kinde-auth-nextjs",
    "expo-modules-core",
    "expo-secure-store",
  ],
  async redirects() {
    return [
      {
        source: "/sign-in",
        destination: "/api/auth/login",
        permanent: true,
      },
      {
        source: "/sign-up",
        destination: "/api/auth/register",
        permanent: true,
      },
    ];
  },

  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    config.resolve.alias.canvas = false;
    config.resolve.alias.encoding = false;
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        "expo-secure-store": false,
        "expo-modules-core": false,
      };
    }
    return config;
  },
};

module.exports = nextConfig;

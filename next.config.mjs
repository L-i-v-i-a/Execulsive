/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '192.168.0.119',
        port: '4000',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'customer-behaviour-app.onrender.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
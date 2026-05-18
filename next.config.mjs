/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.pravatar.cc',
      },
    ],
    domains: [
      "images.unsplash.com",
      "randomuser.me"
    ],
  },
};

export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: process.env.S3_HOSTNAME,
        pathname: '/**',
      },
    ],
  },
  sassOptions: {
    additionalData: `
      @use "@/styles/_variables" as *;
    `,
  },
};

module.exports = nextConfig;

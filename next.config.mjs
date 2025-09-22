/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io', // ناڤ و نیشانێ دۆمەینێ وێنەیێن Sanity
        port: '',
        pathname: '**',
      },
    ],
  },
};

export default nextConfig;

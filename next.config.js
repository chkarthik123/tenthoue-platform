/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'images.unsplash.com',
      'plus.unsplash.com',
      'cdn.pixabay.com',
      'via.placeholder.com'
    ],
  },
};

module.exports = nextConfig;

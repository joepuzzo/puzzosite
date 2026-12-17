module.exports = {
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"]
    });
    return config;
  },
  images: {
    domains: ['https://google.com/favicon.ico'],
  },
  async redirects() {
    return [
      {
        source: "/tesla",
        destination: "/",
        permanent: false,
      },
    ];
  },
};
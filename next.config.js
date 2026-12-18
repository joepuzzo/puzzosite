module.exports = {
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
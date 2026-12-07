// The main domain. Every other domain (and www) redirects here, keeping the path.
const MAIN = "matrubhasha.co.in";
const OTHERS = [
  "www.matrubhasha.co.in",
  "matrubasha.com",
  "www.matrubasha.com",
  "matrubhasha.dev",
  "www.matrubhasha.dev",
];

export default {
  async redirects() {
    return OTHERS.map((host) => ({
      source: "/:path*",
      has: [{ type: "host", value: host }],
      destination: `https://${MAIN}/:path*`,
      permanent: true,
    }));
  },
};

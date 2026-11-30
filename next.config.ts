import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

/* Pages from the previous site, folded into the current ones. */
const moved: Array<[string, string]> = [
  ["/certifications", "/about"],
  ["/industries", "/about"],
  ["/team", "/about"],
  ["/contact", "/#kontakt"],
  ["/v1", "/"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return moved.flatMap(([from, to]) => [
      { source: from, destination: to, permanent: true },
      { source: `/:locale(de|en|sr|nl)${from}`, destination: `/:locale${to === "/" ? "" : to}`, permanent: true },
    ]);
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);

import type { APIRoute } from "astro";
import { absoluteUrl, config } from "../lib/config";

const paths = [
  "/",
  "/services/",
  ...config.services.map((service) => service.path),
  ...(config.doula ? [config.doula.path] : []),
  "/pricing/",
  "/team/",
  ...config.team.map((member) => `/team/${member.slug}/`),
  "/policies/",
  "/contact/",
  "/book/",
  "/privacy/",
];

export const GET: APIRoute = () => {
  const urls = paths
    .map(
      (path) => `  <url>
    <loc>${absoluteUrl(path)}</loc>
  </url>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};

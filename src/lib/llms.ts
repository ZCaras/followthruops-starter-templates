import { absoluteUrl, config, getAllBookableServices, hasPublishedNap, napLine } from "./config";
import type { ClientConfig } from "./types";

export function buildLlmsTxt(site: ClientConfig = config): string {
  const lines: string[] = [
    `# ${site.business.name}`,
    "",
    `> ${site.business.description}`,
    "",
    "## Contact",
    `- Name: ${site.business.name}`,
    hasPublishedNap(site) ? `- Address: ${napLine(site)}` : "",
    site.business.address.landmark ? `- Landmark: ${site.business.address.landmark}` : "",
    site.business.phoneDisplay ? `- Phone/Text: ${site.business.phoneDisplay}` : "",
    site.business.email ? `- Email: ${site.business.email}` : "",
    site.business.hours.length
      ? `- Hours: ${site.business.hours.map((slot) => slot.label).join("; ")}. ${site.business.hoursNote}`
      : "",
    site.business.priceRange ? `- Price range: ${site.business.priceRange}` : "",
    `- Booking: ${absoluteUrl("/book/", site)}`,
    "",
    ...(site.team.length
      ? [
          "## Practitioners",
          ...site.team.map(
            (member) =>
              `- ${member.name}, ${member.credentials}: ${member.jobTitle}. ${absoluteUrl(`/team/${member.slug}/`, site)}`,
          ),
          "",
        ]
      : []),
    "## Services",
    ...getAllBookableServices(site).flatMap((service) => {
      const priced = service.prices
        .filter((row) => row.price !== null)
        .map((row) => `${row.label} ${row.price === 0 ? "free" : `$${row.price}`}`)
        .join("; ");
      return [
        `- ${service.name}${priced ? `: ${priced}` : ""}.`,
        `  URL: ${absoluteUrl(service.path, site)}`,
        `  Summary: ${service.summary}`,
      ];
    }),
    "",
    "## Key pages",
    `- Home: ${absoluteUrl("/", site)}`,
    `- Services hub: ${absoluteUrl("/services/", site)}`,
    `- Pricing: ${absoluteUrl("/pricing/", site)}`,
    site.team.length ? `- Team: ${absoluteUrl("/team/", site)}` : "",
    site.policies.cancellationSummary || site.policies.noShow
      ? `- Policies: ${absoluteUrl("/policies/", site)}`
      : "",
    `- Contact: ${absoluteUrl("/contact/", site)}`,
    `- Book: ${absoluteUrl("/book/", site)}`,
    "",
    ...(site.policies.cancellationSummary || site.policies.noShow || (site.reviews.ratingValue && site.reviews.reviewCount)
      ? [
          "## Policies",
          site.policies.cancellationSummary ? `- ${site.policies.cancellationSummary}` : "",
          site.policies.noShow ? `- ${site.policies.noShow}` : "",
          site.reviews.ratingValue && site.reviews.reviewCount
            ? `- Rating: ${site.reviews.ratingValue} stars from ${site.reviews.reviewCount} ${site.reviews.sourceLabel ?? "reviews"}.`
            : "",
          "",
        ]
      : []),
    "## Notes",
    ...site.llmsNotes.map((note) => `- ${note}`),
    "- This file is generated from the active client config for entity hygiene.",
    "",
    "## Optional",
    `- Sitemap: ${absoluteUrl("/sitemap.xml", site)}`,
    `- Robots: ${absoluteUrl("/robots.txt", site)}`,
    `- Full pricing: ${absoluteUrl("/pricing/", site)}`,
    "",
  ];

  return lines.filter((line, index, arr) => !(line === "" && arr[index - 1] === "")).join("\n");
}

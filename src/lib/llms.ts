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
    hasPublishedNap(site) ? `- Address: ${napLine(site)}` : "- Address: added when the client publishes NAP",
    site.business.address.landmark ? `- Landmark: ${site.business.address.landmark}` : "",
    site.business.phoneDisplay ? `- Phone/Text: ${site.business.phoneDisplay}` : "- Phone/Text: added when published",
    site.business.email ? `- Email: ${site.business.email}` : "",
    site.business.hours.length
      ? `- Hours: ${site.business.hours.map((slot) => slot.label).join("; ")}. ${site.business.hoursNote}`
      : "- Hours: added when published",
    site.business.priceRange ? `- Price range: ${site.business.priceRange}` : "",
    `- Booking: ${absoluteUrl("/book/", site)}`,
    "",
    "## Practitioners",
    ...(site.team.length
      ? site.team.map(
          (member) =>
            `- ${member.name}, ${member.credentials}: ${member.jobTitle}. ${absoluteUrl(`/team/${member.slug}/`, site)}`,
        )
      : ["- Practitioner bios are added when the client supplies them."]),
    "",
    "## Services",
    ...getAllBookableServices(site).flatMap((service) => {
      const priced = service.prices
        .filter((row) => row.price !== null)
        .map((row) => `${row.label} ${row.price === 0 ? "free" : `$${row.price}`}`)
        .join("; ");
      return [
        `- ${service.name}: ${priced || "pricing confirmed at booking"}.`,
        `  URL: ${absoluteUrl(service.path, site)}`,
        `  Summary: ${service.summary}`,
      ];
    }),
    "",
    "## Key pages",
    `- Home: ${absoluteUrl("/", site)}`,
    `- Services hub: ${absoluteUrl("/services/", site)}`,
    `- Pricing: ${absoluteUrl("/pricing/", site)}`,
    `- Team: ${absoluteUrl("/team/", site)}`,
    `- Policies: ${absoluteUrl("/policies/", site)}`,
    `- Contact: ${absoluteUrl("/contact/", site)}`,
    `- Book: ${absoluteUrl("/book/", site)}`,
    "",
    "## Policies",
    `- ${site.policies.cancellationSummary}`,
    `- ${site.policies.noShow}`,
    site.reviews.ratingValue && site.reviews.reviewCount
      ? `- Rating: ${site.reviews.ratingValue} stars from ${site.reviews.reviewCount} ${site.reviews.sourceLabel ?? "reviews"}.`
      : "- Reviews: published only when the client supplies verified reviews.",
    "",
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

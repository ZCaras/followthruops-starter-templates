import { absoluteUrl, config, getAllBookableServices, napLine } from "./config";

export function buildLlmsTxt(): string {
  const lines: string[] = [
    `# ${config.business.name}`,
    "",
    `> ${config.business.description}`,
    "",
    "## Contact",
    `- Name: ${config.business.name}`,
    `- Address: ${napLine()}`,
    config.business.address.landmark ? `- Landmark: ${config.business.address.landmark}` : "",
    `- Phone/Text: ${config.business.phoneDisplay}`,
    `- Email: ${config.business.email}`,
    `- Hours: ${config.business.hours.map((slot) => slot.label).join("; ")}. ${config.business.hoursNote}`,
    `- Price range: ${config.business.priceRange}`,
    `- Booking: ${absoluteUrl("/book/")} or call/text ${config.business.phoneDisplay}`,
    `- Live calendar: ${config.booking.providerUrl}`,
    "",
    "## Practitioners",
    ...config.team.map(
      (member) =>
        `- ${member.name}, ${member.credentials}: ${member.jobTitle}. ${absoluteUrl(`/team/${member.slug}/`)}`,
    ),
    "",
    "## Services",
    ...getAllBookableServices().flatMap((service) => {
      const priced = service.prices
        .filter((row) => row.price !== null)
        .map((row) => `${row.label} ${row.price === 0 ? "free" : `$${row.price}`}`)
        .join("; ");
      return [
        `- ${service.name}: ${priced || "pricing confirmed by phone"}.`,
        `  URL: ${absoluteUrl(service.path)}`,
        `  Summary: ${service.summary}`,
      ];
    }),
    "",
    "## Key pages",
    `- Home: ${absoluteUrl("/")}`,
    `- Services hub: ${absoluteUrl("/services/")}`,
    `- Pricing: ${absoluteUrl("/pricing/")}`,
    `- Team: ${absoluteUrl("/team/")}`,
    `- Doula: ${absoluteUrl("/doula-services/")}`,
    `- Policies: ${absoluteUrl("/policies/")}`,
    `- Contact: ${absoluteUrl("/contact/")}`,
    `- Book: ${absoluteUrl("/book/")}`,
    "",
    "## Policies",
    `- ${config.policies.cancellationSummary}`,
    `- ${config.policies.noShow}`,
    `- Rating: ${config.reviews.ratingValue} stars from ${config.reviews.reviewCount} ${config.reviews.sourceLabel}.`,
    `- ${config.reviews.note}`,
    "",
    "## Notes",
    ...config.llmsNotes.map((note) => `- ${note}`),
    "- Rapid NFR is not a massage; clients remain clothed in stretchy athletic wear.",
    "- This file is generated from client.config.ts for entity hygiene.",
    "",
    "## Optional",
    `- Sitemap: ${absoluteUrl("/sitemap.xml")}`,
    `- Robots: ${absoluteUrl("/robots.txt")}`,
    `- Full pricing: ${absoluteUrl("/pricing/")}`,
    "",
  ];

  return lines.filter((line, index, arr) => !(line === "" && arr[index - 1] === "")).join("\n");
}

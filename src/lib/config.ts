import { clientConfig } from "../../client.config";
import type { ClientConfig, ServiceContent, TeamMember } from "./types";

/** Active site config. Swap this import to launch another client. */
export const config: ClientConfig = clientConfig;

export function absoluteUrl(path: string, site: ClientConfig = config): string {
  const base = site.siteUrl.replace(/\/$/, "");
  if (!path || path === "/") return `${base}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (/\.[a-z0-9]+$/i.test(normalized)) return `${base}${normalized}`;
  return `${base}${normalized.endsWith("/") ? normalized : `${normalized}/`}`;
}

export function getService(slug: string, site: ClientConfig = config): ServiceContent | undefined {
  if (site.doula?.slug === slug) return site.doula;
  return site.services.find((service) => service.slug === slug);
}

export function getAllBookableServices(site: ClientConfig = config): ServiceContent[] {
  return site.doula ? [...site.services, site.doula] : [...site.services];
}

export function getTeamMember(slug: string, site: ClientConfig = config): TeamMember | undefined {
  return site.team.find((member) => member.slug === slug);
}

export function formatPrice(price: number | null | undefined): string {
  if (price === null || price === undefined) return "";
  if (price === 0) return "Free";
  return `$${price}`;
}

export function hasPublishedPrice(price: number | null | undefined): boolean {
  return price !== null && price !== undefined;
}

export function hasAnyPublishedPrice(
  rows: { price: number | null }[],
): boolean {
  return rows.some((row) => hasPublishedPrice(row.price));
}

export function formatDurationPrice(row: {
  label: string;
  durationMinutes?: number;
  price: number | null;
}): string {
  const duration = row.durationMinutes ? `${row.durationMinutes} min` : row.label;
  const price = formatPrice(row.price);
  return price ? `${duration} · ${price}` : duration;
}

export function hasPublishedNap(site: ClientConfig = config): boolean {
  const { address, phoneDisplay } = site.business;
  return Boolean(
    address.streetAddress &&
      address.addressLocality &&
      address.addressRegion &&
      address.postalCode &&
      phoneDisplay,
  );
}

export function hasPublishedHours(site: ClientConfig = config): boolean {
  return site.business.hours.length > 0 || Boolean(site.business.hoursNote);
}

export function hasPublishedVisit(site: ClientConfig = config): boolean {
  return (
    hasPublishedNap(site) ||
    hasPublishedHours(site) ||
    Boolean(site.business.phoneDisplay) ||
    Boolean(site.business.email)
  );
}

export function hasPublishedText(value: string | undefined | null): boolean {
  return Boolean(value && value.trim());
}

export function hasPublishedPolicies(site: ClientConfig = config): boolean {
  const { policies } = site;
  return (
    hasPublishedText(policies.cancellationSummary) ||
    policies.cancellationDetail.some((paragraph) => hasPublishedText(paragraph)) ||
    hasPublishedText(policies.noShow) ||
    hasPublishedText(policies.lateArrival) ||
    hasPublishedText(policies.communication)
  );
}

export function visibleNav(site: ClientConfig = config) {
  return site.nav.filter((item) => {
    if (item.href.includes("#visit") && !hasPublishedVisit(site)) return false;
    return true;
  });
}

export function napLine(site: ClientConfig = config): string {
  const { address } = site.business;
  if (!address.streetAddress || !address.addressLocality) return "";
  return `${address.streetAddress}, ${address.addressLocality}, ${address.addressRegion} ${address.postalCode}`.trim();
}

export function hasReviews(site: ClientConfig = config): boolean {
  const quotes = site.reviews.quotes?.length ?? 0;
  const rating = Boolean(site.reviews.ratingValue && site.reviews.reviewCount);
  return quotes > 0 || rating;
}

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/** False for a service with no published durations or prices, so empty tables stay hidden. */
export function hasMenuRows(service: ServiceContent): boolean {
  return service.prices.length > 0;
}

/** Bundled demos live under /examples/<name>/. A real client's home is always "/". */
export function homePath(site: ClientConfig): string {
  return site.services[0]?.path.match(/^\/examples\/[^/]+\//)?.[0] ?? "/";
}

export function isExampleSite(site: ClientConfig): boolean {
  return homePath(site) !== "/";
}

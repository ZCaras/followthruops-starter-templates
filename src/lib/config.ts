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

export function formatPrice(price: number | null): string {
  if (price === null) return "Confirmed at booking";
  if (price === 0) return "Free";
  return `$${price}`;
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

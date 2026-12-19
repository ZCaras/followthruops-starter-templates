import { clientConfig } from "../../client.config";
import type { ClientConfig, ServiceContent, TeamMember } from "./types";

/** Active site config. Swap this import to launch another client. */
export const config: ClientConfig = clientConfig;

export function absoluteUrl(path: string): string {
  const base = config.siteUrl.replace(/\/$/, "");
  if (!path || path === "/") return `${base}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (/\.[a-z0-9]+$/i.test(normalized)) return `${base}${normalized}`;
  return `${base}${normalized.endsWith("/") ? normalized : `${normalized}/`}`;
}

export function getService(slug: string): ServiceContent | undefined {
  if (config.doula?.slug === slug) return config.doula;
  return config.services.find((service) => service.slug === slug);
}

export function getAllBookableServices(): ServiceContent[] {
  return config.doula ? [...config.services, config.doula] : [...config.services];
}

export function getTeamMember(slug: string): TeamMember | undefined {
  return config.team.find((member) => member.slug === slug);
}

export function formatPrice(price: number | null): string {
  if (price === null) return "Call for pricing";
  if (price === 0) return "Free";
  return `$${price}`;
}

export function napLine(): string {
  const { address } = config.business;
  return `${address.streetAddress}, ${address.addressLocality}, ${address.addressRegion} ${address.postalCode}`;
}

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

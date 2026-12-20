import { absoluteUrl, config, getAllBookableServices, getService, getTeamMember } from "./config";
import type { ClientConfig, FaqItem, ServiceContent, TeamMember } from "./types";

type GraphNode = Record<string, unknown>;

export interface SchemaPageInput {
  path: string;
  title: string;
  description: string;
  faqs?: FaqItem[];
  breadcrumbs?: { name: string; path: string }[];
  serviceSlug?: string;
  personSlug?: string;
  includeAllServices?: boolean;
  includeAllPeople?: boolean;
  medicalWebPage?: boolean;
  site?: ClientConfig;
}

function siteOf(input?: SchemaPageInput | ClientConfig): ClientConfig {
  if (!input) return config;
  if ("vertical" in input && "business" in input) return input;
  return input.site ?? config;
}

function orgId(site: ClientConfig) {
  const base = site.siteUrl.replace(/\/$/, "");
  return site.vertical === "medspa" ? `${base}/examples/medspa/#organization` : `${base}/#organization`;
}

function websiteId(site: ClientConfig) {
  const base = site.siteUrl.replace(/\/$/, "");
  return site.vertical === "medspa" ? `${base}/examples/medspa/#website` : `${base}/#website`;
}

function serviceId(site: ClientConfig, service: ServiceContent) {
  return `${absoluteUrl(service.path, site)}#service`;
}

function personId(site: ClientConfig, member: TeamMember) {
  const suffix = member.schemaType === "Physician" ? "physician" : "person";
  return `${absoluteUrl(`/team/${member.slug}/`, site)}#${suffix}`;
}

function postalAddress(site: ClientConfig) {
  const { address } = site.business;
  if (!address.streetAddress || !address.addressLocality) return undefined;
  return {
    "@type": "PostalAddress",
    streetAddress: address.streetAddress,
    addressLocality: address.addressLocality,
    addressRegion: address.addressRegion,
    postalCode: address.postalCode,
    addressCountry: address.addressCountry,
  };
}

function openingHours(site: ClientConfig) {
  if (!site.business.hours.length) return undefined;
  return site.business.hours.map((slot) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: slot.days,
    opens: slot.opens,
    closes: slot.closes,
  }));
}

function organizationNode(site: ClientConfig): GraphNode {
  const massageTypes = ["LocalBusiness", "HealthAndBeautyBusiness", "DaySpa"];
  const medspaTypes = ["LocalBusiness", "MedicalBusiness", "MedicalClinic", "HealthAndBeautyBusiness"];
  const node: GraphNode = {
    "@type": site.vertical === "medspa" ? medspaTypes : massageTypes,
    "@id": orgId(site),
    name: site.business.name,
    url: absoluteUrl("/", site),
    logo: absoluteUrl(site.business.logoPath, site),
    image: absoluteUrl(site.business.imagePath, site),
    description: site.business.description,
  };

  if (site.business.phoneDisplay) {
    node.telephone = `+1-${site.business.phoneDisplay}`;
  }
  if (site.business.email) node.email = site.business.email;
  if (site.business.priceRange) node.priceRange = site.business.priceRange;

  const address = postalAddress(site);
  if (address) node.address = address;

  if (site.business.geo) {
    node.geo = {
      "@type": "GeoCoordinates",
      latitude: site.business.geo.latitude,
      longitude: site.business.geo.longitude,
    };
  }

  if (site.business.areaServed.length) {
    node.areaServed = site.business.areaServed.map((name) => ({
      "@type": "City",
      name,
    }));
  }

  const hours = openingHours(site);
  if (hours) node.openingHoursSpecification = hours;
  if (site.business.sameAs.length) node.sameAs = site.business.sameAs;
  if (site.team.length) {
    node.employee = site.team.map((member) => ({ "@id": personId(site, member) }));
  }

  if (site.vertical === "massage") {
    node.additionalType = [
      "https://www.wikidata.org/wiki/Q179415",
      "https://en.wikipedia.org/wiki/Massage_therapy",
    ];
  }

  const offers = getAllBookableServices(site)
    .filter((service) => service.prices.some((row) => row.price !== null && row.price > 0))
    .map((service) => {
      const priced = service.prices.filter((row) => typeof row.price === "number") as {
        price: number;
      }[];
      const amounts = priced.map((row) => row.price);
      return {
        "@type": "Offer",
        itemOffered: { "@id": serviceId(site, service) },
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "USD",
          minPrice: String(Math.min(...amounts)),
          maxPrice: String(Math.max(...amounts)),
        },
      };
    });

  if (offers.length) {
    node.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name: site.vertical === "medspa" ? "Aesthetic treatments" : "Massage services",
      itemListElement: offers,
    };
  }

  node.potentialAction = {
    "@type": "ReserveAction",
    target: absoluteUrl(site.vertical === "medspa" ? "/examples/medspa/" : "/book/", site),
    name: site.ctaLabel,
  };

  return node;
}

function websiteNode(site: ClientConfig): GraphNode {
  return {
    "@type": "WebSite",
    "@id": websiteId(site),
    url: absoluteUrl("/", site),
    name: site.business.name,
    publisher: { "@id": orgId(site) },
  };
}

function serviceNode(site: ClientConfig, service: ServiceContent): GraphNode {
  const priced = service.prices.filter((row) => typeof row.price === "number" && row.price > 0);
  const node: GraphNode = {
    "@type": "Service",
    "@id": serviceId(site, service),
    name: service.name,
    serviceType: service.name,
    description: service.summary,
    provider: { "@id": orgId(site) },
    url: absoluteUrl(service.path, site),
  };

  if (site.business.address.addressLocality) {
    node.areaServed = {
      "@type": "City",
      name: site.business.address.addressLocality,
    };
  }

  if (priced.length) {
    node.offers = priced.map((row) => ({
      "@type": "Offer",
      name: row.label,
      price: String(row.price),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: absoluteUrl(service.path, site),
    }));
  }

  return node;
}

function procedureNode(site: ClientConfig, service: ServiceContent): GraphNode {
  return {
    "@type": "MedicalProcedure",
    "@id": `${absoluteUrl(service.path, site)}#procedure`,
    name: service.name,
    procedureType: "NoninvasiveProcedure",
    howPerformed: service.medspa?.goodFaithExam ?? service.summary,
    url: absoluteUrl(service.path, site),
  };
}

function personNode(site: ClientConfig, member: TeamMember): GraphNode {
  const node: GraphNode = {
    "@type": member.schemaType,
    "@id": personId(site, member),
    name: `${member.name}, ${member.credentials}`,
    jobTitle: member.jobTitle,
    worksFor: { "@id": orgId(site) },
    description: member.bio[0],
    knowsAbout: member.knowsAbout,
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: member.credentials,
    },
  };

  const identifiers = [];
  if (member.npi) {
    identifiers.push({
      "@type": "PropertyValue",
      propertyID: "NPI",
      value: member.npi,
    });
  }
  if (member.licenseNumber && member.licenseLabel) {
    identifiers.push({
      "@type": "PropertyValue",
      propertyID: member.licenseLabel,
      value: member.licenseNumber,
    });
  }
  if (identifiers.length) node.identifier = identifiers;
  return node;
}

function faqNode(site: ClientConfig, path: string, faqs: FaqItem[]): GraphNode {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path, site)}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

function breadcrumbNode(
  site: ClientConfig,
  path: string,
  crumbs: { name: string; path: string }[],
): GraphNode {
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(path, site)}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path, site),
    })),
  };
}

function medicalWebPageNode(site: ClientConfig, input: SchemaPageInput, service?: ServiceContent): GraphNode {
  const director = site.medicalDirector;
  return {
    "@type": "MedicalWebPage",
    "@id": `${absoluteUrl(input.path, site)}#webpage`,
    url: absoluteUrl(input.path, site),
    name: input.title,
    about: service
      ? { "@id": `${absoluteUrl(service.path, site)}#procedure` }
      : { "@id": orgId(site) },
    reviewedBy: director
      ? { "@id": `${absoluteUrl(`/team/${director.slug}/`, site)}#physician` }
      : undefined,
    lastReviewed: service?.medspa?.lastReviewed || undefined,
    isPartOf: { "@id": websiteId(site) },
    citation: service?.medspa?.citations.map((citation) => citation.href),
  };
}

export function buildGraph(input: SchemaPageInput) {
  const site = siteOf(input);
  const graph: GraphNode[] = [organizationNode(site), websiteNode(site)];

  if (input.includeAllServices) {
    for (const service of getAllBookableServices(site)) {
      graph.push(serviceNode(site, service));
      if (site.vertical === "medspa") graph.push(procedureNode(site, service));
    }
  } else if (input.serviceSlug) {
    const service = getService(input.serviceSlug, site);
    if (service) {
      graph.push(serviceNode(site, service));
      if (site.vertical === "medspa") graph.push(procedureNode(site, service));
    }
  }

  if (input.includeAllPeople) {
    for (const member of site.team) graph.push(personNode(site, member));
  } else if (input.personSlug) {
    const member = getTeamMember(input.personSlug, site);
    if (member) graph.push(personNode(site, member));
  } else if (input.serviceSlug) {
    const service = getService(input.serviceSlug, site);
    for (const slug of service?.therapistSlugs ?? []) {
      const member = getTeamMember(slug, site);
      if (member) graph.push(personNode(site, member));
    }
  }

  if (input.medicalWebPage || (site.vertical === "medspa" && input.serviceSlug && site.medicalDirector)) {
    graph.push(medicalWebPageNode(site, input, input.serviceSlug ? getService(input.serviceSlug, site) : undefined));
  }

  if (input.breadcrumbs?.length) {
    graph.push(breadcrumbNode(site, input.path, input.breadcrumbs));
  }

  if (input.faqs?.length) {
    graph.push(faqNode(site, input.path, input.faqs));
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function jsonLd(input: SchemaPageInput): string {
  return JSON.stringify(buildGraph(input));
}

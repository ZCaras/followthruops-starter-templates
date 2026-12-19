import { absoluteUrl, config, getAllBookableServices, getService, getTeamMember } from "./config";
import type { FaqItem, ServiceContent, TeamMember } from "./types";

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
}

function orgId() {
  return `${config.siteUrl.replace(/\/$/, "")}/#organization`;
}

function websiteId() {
  return `${config.siteUrl.replace(/\/$/, "")}/#website`;
}

function serviceId(service: ServiceContent) {
  return `${absoluteUrl(service.path)}#service`;
}

function personId(member: TeamMember) {
  const suffix = member.schemaType === "Physician" ? "physician" : "person";
  return `${absoluteUrl(`/team/${member.slug}/`)}#${suffix}`;
}

function postalAddress() {
  const { address } = config.business;
  return {
    "@type": "PostalAddress",
    streetAddress: address.streetAddress,
    addressLocality: address.addressLocality,
    addressRegion: address.addressRegion,
    postalCode: address.postalCode,
    addressCountry: address.addressCountry,
  };
}

function openingHours() {
  return config.business.hours.map((slot) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: slot.days,
    opens: slot.opens,
    closes: slot.closes,
  }));
}

function organizationNode(): GraphNode {
  const massageTypes = ["HealthAndBeautyBusiness", "DaySpa"];
  const medspaTypes = ["MedicalBusiness", "MedicalClinic", "HealthAndBeautyBusiness"];
  const node: GraphNode = {
    "@type": config.vertical === "medspa" ? medspaTypes : massageTypes,
    "@id": orgId(),
    name: config.business.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl(config.business.logoPath),
    image: absoluteUrl(config.business.imagePath),
    description: config.business.description,
    telephone: `+1-${config.business.phoneDisplay}`,
    email: config.business.email,
    priceRange: config.business.priceRange,
    address: postalAddress(),
    geo: {
      "@type": "GeoCoordinates",
      latitude: config.business.geo.latitude,
      longitude: config.business.geo.longitude,
    },
    areaServed: config.business.areaServed.map((name) => ({
      "@type": "City",
      name,
    })),
    openingHoursSpecification: openingHours(),
    sameAs: config.business.sameAs,
    employee: config.team.map((member) => ({ "@id": personId(member) })),
  };

  if (config.vertical === "massage") {
    node.additionalType = [
      "https://www.wikidata.org/wiki/Q179415",
      "https://en.wikipedia.org/wiki/Massage_therapy",
    ];
  }

  if (config.vertical === "medspa") {
    node.medicalSpecialty = ["Dermatology"];
  }

  const offers = getAllBookableServices()
    .filter((service) => service.prices.some((row) => row.price !== null && row.price > 0))
    .map((service) => {
      const priced = service.prices.filter((row) => typeof row.price === "number") as {
        price: number;
      }[];
      const amounts = priced.map((row) => row.price);
      return {
        "@type": "Offer",
        itemOffered: { "@id": serviceId(service) },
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
      name: config.vertical === "medspa" ? "Medical aesthetic treatments" : "Massage and Rapid NFR",
      itemListElement: offers,
    };
  }

  node.potentialAction = {
    "@type": "ReserveAction",
    target: absoluteUrl("/book/"),
    name: "Book an appointment",
  };

  return node;
}

function websiteNode(): GraphNode {
  return {
    "@type": "WebSite",
    "@id": websiteId(),
    url: absoluteUrl("/"),
    name: config.business.name,
    publisher: { "@id": orgId() },
  };
}

function serviceNode(service: ServiceContent): GraphNode {
  const priced = service.prices.filter((row) => typeof row.price === "number" && row.price > 0);
  const node: GraphNode = {
    "@type": config.vertical === "medspa" ? "MedicalProcedure" : "Service",
    "@id":
      config.vertical === "medspa"
        ? `${absoluteUrl(service.path)}#procedure`
        : serviceId(service),
    name: service.name,
    description: service.summary,
    provider: { "@id": orgId() },
    areaServed: {
      "@type": "City",
      name: config.business.address.addressLocality,
    },
    url: absoluteUrl(service.path),
  };

  if (config.vertical === "massage") {
    node.serviceType = service.name;
  } else {
    node.procedureType = "NoninvasiveProcedure";
    node.howPerformed = service.medspa?.goodFaithExam ?? service.summary;
  }

  if (priced.length) {
    node.offers = priced.map((row) => ({
      "@type": "Offer",
      name: row.label,
      price: String(row.price),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: absoluteUrl(service.path),
    }));
  }

  return node;
}

function personNode(member: TeamMember): GraphNode {
  const node: GraphNode = {
    "@type": member.schemaType,
    "@id": personId(member),
    name: `${member.name}, ${member.credentials}`,
    jobTitle: member.jobTitle,
    worksFor: { "@id": orgId() },
    description: member.bio[0],
    knowsAbout: member.knowsAbout,
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: member.schemaType === "Physician" ? "license" : "license",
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
  if (member.schemaType === "Physician") {
    node.medicalSpecialty = "Dermatology";
  }
  return node;
}

function faqNode(path: string, faqs: FaqItem[]): GraphNode {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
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

function breadcrumbNode(path: string, crumbs: { name: string; path: string }[]): GraphNode {
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(path)}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

function medicalWebPageNode(input: SchemaPageInput, service?: ServiceContent): GraphNode {
  const director = config.medicalDirector;
  return {
    "@type": "MedicalWebPage",
    "@id": `${absoluteUrl(input.path)}#webpage`,
    url: absoluteUrl(input.path),
    name: input.title,
    about: service ? { "@id": `${absoluteUrl(service.path)}#procedure` } : { "@id": orgId() },
    reviewedBy: director
      ? { "@id": `${absoluteUrl(`/team/${director.slug}/`)}#physician` }
      : undefined,
    lastReviewed: service?.medspa?.lastReviewed,
    isPartOf: { "@id": websiteId() },
    citation: service?.medspa?.citations.map((citation) => citation.href),
  };
}

export function buildGraph(input: SchemaPageInput) {
  const graph: GraphNode[] = [organizationNode(), websiteNode()];

  if (input.includeAllServices) {
    for (const service of getAllBookableServices()) {
      graph.push(serviceNode(service));
    }
  } else if (input.serviceSlug) {
    const service = getService(input.serviceSlug);
    if (service) graph.push(serviceNode(service));
  }

  if (input.includeAllPeople) {
    for (const member of config.team) graph.push(personNode(member));
  } else if (input.personSlug) {
    const member = getTeamMember(input.personSlug);
    if (member) graph.push(personNode(member));
  } else if (input.serviceSlug) {
    const service = getService(input.serviceSlug);
    for (const slug of service?.therapistSlugs ?? []) {
      const member = getTeamMember(slug);
      if (member) graph.push(personNode(member));
    }
  }

  if (input.medicalWebPage || (config.vertical === "medspa" && input.serviceSlug)) {
    graph.push(medicalWebPageNode(input, input.serviceSlug ? getService(input.serviceSlug) : undefined));
  }

  if (input.breadcrumbs?.length) {
    graph.push(breadcrumbNode(input.path, input.breadcrumbs));
  }

  if (input.faqs?.length) {
    graph.push(faqNode(input.path, input.faqs));
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function jsonLd(input: SchemaPageInput): string {
  return JSON.stringify(buildGraph(input));
}

export type Vertical = "massage" | "medspa";

export interface BrandTokens {
  ground: string;
  card: string;
  border: string;
  ink: string;
  body: string;
  accent: string;
  accentHover: string;
  onAccent: string;
  chip: string;
  band?: string;
  displayFont: string;
  bodyFont: string;
}

export interface PostalAddress {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: string;
  landmark?: string;
}

export interface GeoPoint {
  latitude: number;
  longitude: number;
}

export interface HoursSpec {
  days: string[];
  opens: string;
  closes: string;
  label: string;
}

export interface PriceRow {
  label: string;
  durationMinutes?: number;
  price: number | null;
  priceNote?: string;
  packageLabel?: string;
  packagePrice?: number;
  packageSessions?: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceContent {
  slug: string;
  path: string;
  name: string;
  shortName: string;
  navLabel?: string;
  category?: string;
  h1: string;
  title: string;
  description: string;
  capsule: string;
  summary: string;
  whoFor: string[];
  whoNotFor: string[];
  steps: { title: string; body: string }[];
  prices: PriceRow[];
  faqs: FaqItem[];
  related: string[];
  therapistSlugs: string[];
  image?: string;
  imageAlt?: string;
  bookingServiceId: string;
  notes?: string[];
  medspa?: {
    risks: string[];
    contraindications: string[];
    goodFaithExam: string;
    citations: { label: string; href: string }[];
    lastReviewed: string;
    reviewedBySlug: string;
  };
}

export interface TeamMember {
  slug: string;
  name: string;
  credentials: string;
  jobTitle: string;
  h1: string;
  title: string;
  description: string;
  capsule: string;
  bio: string[];
  specialties: string[];
  knowsAbout: string[];
  schemaType: "Person" | "Physician";
  npi?: string;
  licenseLabel?: string;
  licenseNumber?: string;
  imageInitials: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ReviewQuote {
  quote: string;
  attribution: string;
}

export interface ReviewSummary {
  ratingValue?: string;
  reviewCount?: number;
  sourceLabel?: string;
  note?: string;
  quotes?: ReviewQuote[];
}

export interface ApproachContent {
  kicker: string;
  title: string;
  body: string[];
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
}

export interface MembershipContent {
  title: string;
  summary: string;
  href?: string;
}

export interface BookingSettings {
  provider: "demo" | "vagaro" | "boulevard" | "mangomint" | "highlevel" | "jane";
  providerLabel: string;
  providerUrl: string;
  embedAllowed: boolean;
  embedNote: string;
  modalTitle: string;
  demoDisclaimer: string;
}

export interface MedicalDirector {
  name: string;
  credentials: string;
  licenseState: string;
  licenseNumber: string;
  npi: string;
  lastReviewed: string;
  slug: string;
}

export interface ClientConfig {
  vertical: Vertical;
  siteUrl: string;
  locale: string;
  wordmark: {
    name: string;
    subtitle: string;
  };
  ctaLabel: string;
  business: {
    name: string;
    legalName: string;
    tagline: string;
    description: string;
    phoneDisplay: string;
    phoneTel: string;
    email: string;
    address: PostalAddress;
    geo?: GeoPoint;
    hours: HoursSpec[];
    hoursNote: string;
    priceRange: string;
    areaServed: string[];
    sameAs: string[];
    logoPath: string;
    imagePath: string;
  };
  brand: BrandTokens;
  nav: NavItem[];
  hero: {
    h1: string;
    h1Italic?: string;
    subhead: string;
    image: string;
    imageAlt: string;
    imageWidth: number;
    imageHeight: number;
  };
  proofChips: string[];
  approach?: ApproachContent;
  membership?: MembershipContent;
  homepageCapsule?: string;
  consultationSteps?: { title: string; body: string }[];
  services: ServiceContent[];
  doula?: ServiceContent;
  team: TeamMember[];
  reviews: ReviewSummary;
  homepageFaqs: FaqItem[];
  policies: {
    cancellationHours: number;
    cancellationSummary: string;
    cancellationDetail: string[];
    noShow: string;
    lateArrival: string;
    communication: string;
  };
  booking: BookingSettings;
  medicalDirector?: MedicalDirector;
  llmsNotes: string[];
}

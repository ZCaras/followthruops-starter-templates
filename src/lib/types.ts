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
  band: string;
  /** Large solid color areas, and the text and button that sit on them. */
  field: string;
  onField: string;
  pop: string;
  onPop: string;
  displayFont: string;
  bodyFont: string;
}

/** Client brand: usually just `color`. Any single token can be overridden. */
export interface BrandInput extends Partial<BrandTokens> {
  /** Main color from the client's logo, as #rrggbb. */
  color?: string;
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
  /** Deep link to this service in the client's booking system. */
  bookingUrl?: string;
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

export type LookId = "color" | "oura" | "desk" | "photo" | "body" | "escape" | "shop";

/** One tappable point on the hero picture in the `body` look. */
export interface HeroSpot {
  /** Where it hurts, in the visitor's words. */
  area: string;
  /** Position on the picture, in percent from its left and top edges. */
  x: number;
  y: number;
  /** One or two sentences on the session we suggest. No medical claims. */
  suggestion: string;
  bookingServiceId: string;
}

/** One landing page for one ad or campaign. The page and the ad must make the same promise. */
export interface OfferContent {
  slug: string;
  title: string;
  description: string;
  h1: string;
  subhead: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  /** What the visitor gets. Published facts only. */
  included: string[];
  steps: { title: string; body: string }[];
  faqs: FaqItem[];
  formTitle: string;
  /** Where the lead goes (HTTPS form endpoint). Empty is allowed only on the starter demo. */
  formAction: string;
  thanks: string;
  /** Show the two optional text-message consent boxes. Needs `legal` links. */
  smsConsent?: boolean;
}

export interface ClientConfig {
  /** Page style. See src/lib/looks.ts. */
  look: LookId;
  /** Build /looks/<id>/ so the owner can compare styles. Turn off before launch. */
  previewLooks?: boolean;
  offers?: OfferContent[];
  /** Both links are needed before the text-message consent boxes can show. */
  legal?: { privacyHref: string; termsHref: string };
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
    /** For "Open today until 8" in the `shop` look, e.g. "America/Chicago". */
    timeZone?: string;
    priceRange: string;
    areaServed: string[];
    sameAs: string[];
    logoPath: string;
    imagePath: string;
  };
  brand: BrandInput;
  nav: NavItem[];
  hero: {
    h1: string;
    h1Italic?: string;
    subhead: string;
    image: string;
    imageAlt: string;
    imageWidth: number;
    imageHeight: number;
    /** Tall (2:3) version of the hero photo for phones and for looks that show it in a narrow half. */
    imageTall?: string;
    /** Color along the photo's top edge (#rrggbb). The header matches it, so photo and page join up. */
    photoColor?: string;
    /** Part of the photo to keep in view when it is cropped, as a CSS object-position. */
    focus?: string;
    focusPhone?: string;
    /** `body` look only: the points a visitor can tap. The first one starts open. */
    spots?: HeroSpot[];
  };
  proofChips: string[];
  /** Heading above the service list. Falls back to a plain default. */
  menuTitle?: string;
  approach?: ApproachContent;
  /** Words in the last booking panel. Falls back to a plain default. */
  closing?: { title: string; body: string };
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

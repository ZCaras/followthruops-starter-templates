import type { ClientConfig } from "./src/lib/types";

/**
 * EXAMPLE ONLY — warm-clinical med spa preset.
 *
 * This file is documentation for spinning up a med spa client. It is not the
 * active BodyPoint demo. Replace every placeholder with verified client facts
 * before publishing. Do not invent NPIs, license numbers, prices, or reviews.
 *
 * To preview the reusable med spa components, open /examples/medspa/
 * (noindex). To make this the live site, point src/lib/config.ts at this
 * export and replace placeholder copy with audited facts.
 */
export const medspaExampleConfig: ClientConfig = {
  vertical: "medspa",
  siteUrl: "https://examplemedspa.com",
  locale: "en-US",
  business: {
    name: "Example Aesthetics & Med Spa",
    legalName: "Example Aesthetics & Med Spa",
    tagline: "Physician-overseen aesthetics — EXAMPLE PRESET",
    description:
      "EXAMPLE med spa preset for FollowThruOps. Replace with the client's verified services, Medical Director, and pricing.",
    phoneDisplay: "555-555-0144",
    phoneTel: "5555550144",
    email: "hello@examplemedspa.com",
    address: {
      streetAddress: "450 Oak Ave, Suite 110",
      addressLocality: "Example City",
      addressRegion: "ST",
      postalCode: "00000",
      addressCountry: "US",
    },
    geo: { latitude: 0, longitude: 0 },
    hours: [
      {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "17:00",
        label: "Mon–Fri 9am to 5pm",
      },
    ],
    hoursNote: "EXAMPLE hours — replace with verified hours.",
    priceRange: "$$$",
    areaServed: ["Example City"],
    sameAs: [],
    logoPath: "/favicon.svg",
    imagePath: "/images/studio-room.webp",
  },
  brand: {
    ground: "#F6F3EE",
    card: "#FFFFFF",
    border: "#E3DCD2",
    ink: "#1B2430",
    body: "#3E4A59",
    accent: "#1E3A5F",
    accentHover: "#162C48",
    onAccent: "#FFFFFF",
    chip: "#E8EEF5",
    displayFont: '"Cormorant Garamond", "Times New Roman", serif',
    bodyFont: '"Plus Jakarta Sans", "Segoe UI", sans-serif',
  },
  nav: [
    { label: "Treatments", href: "/treatments/" },
    { label: "Team", href: "/team/" },
    { label: "Pricing", href: "/pricing/" },
  ],
  hero: {
    h1: "Physician-Overseen Injectables in Example City, ST",
    subhead: "EXAMPLE hero — replace with the clinic's verified outcome line.",
    image: "/images/studio-room.webp",
    imageAlt: "Example treatment room placeholder",
    imageWidth: 1400,
    imageHeight: 788,
  },
  proofChips: ["EXAMPLE · replace review count", "Medical Director on staff"],
  services: [
    {
      slug: "botox",
      path: "/treatments/botox/",
      name: "Botox Cosmetic",
      shortName: "Botox",
      h1: "Botox Cosmetic in Example City, ST",
      title: "Botox Cosmetic in Example City, ST | Example Aesthetics",
      description: "EXAMPLE Botox page. Replace with verified per-unit pricing and Medical Director review.",
      capsule:
        "Botox Cosmetic at Example Aesthetics in Example City, ST is a prescription neuromodulator treatment performed after a Good Faith Exam. Licensed injectors work under the Medical Director. EXAMPLE pricing is listed per unit and must be replaced with the client's verified rate before launch. Book a consultation to confirm candidacy.",
      summary:
        "EXAMPLE copy. Describe the treatment, who performs it, and what a visit includes using only client-approved language.",
      whoFor: ["EXAMPLE: adults seeking FDA-labeled cosmetic neuromodulator treatment"],
      whoNotFor: ["EXAMPLE: pregnancy, certain neuromuscular disorders — confirm with the Medical Director"],
      steps: [
        { title: "Good Faith Exam", body: "A qualified provider examines the patient before prescription treatment." },
        { title: "Treatment", body: "The injector administers the planned units and reviews aftercare." },
        { title: "Follow-up", body: "Results and review timing are confirmed at the visit." },
      ],
      prices: [
        {
          label: "Per unit (EXAMPLE)",
          price: 13,
          priceNote: "Replace with the client's published per-unit price.",
        },
      ],
      faqs: [
        {
          question: "Who performs Botox at this example clinic?",
          answer:
            "EXAMPLE: licensed injectors under Medical Director oversight, after a Good Faith Exam.",
        },
        {
          question: "Is a consultation required?",
          answer: "EXAMPLE: prescription treatments require a Good Faith Exam before treatment.",
        },
        {
          question: "How is Botox priced?",
          answer: "EXAMPLE: per unit. Publish only the client's verified price.",
        },
        {
          question: "Who should avoid Botox?",
          answer:
            "EXAMPLE: known allergy to botulinum toxin ingredients, infection at the injection site, or certain neuromuscular disorders. Confirm with the Medical Director.",
        },
      ],
      related: [],
      therapistSlugs: ["dr-alex-smith-md"],
      bookingServiceId: "botox",
      medspa: {
        risks: [
          "EXAMPLE: bruising, swelling, headache, or eyelid ptosis can occur.",
          "Replace with Medical Director-approved risk language.",
        ],
        contraindications: [
          "EXAMPLE: allergy to ingredients, infection at the site, pregnancy or breastfeeding unless cleared.",
        ],
        goodFaithExam:
          "A consultation and Good Faith Exam with a qualified provider is required before prescription treatment.",
        citations: [
          {
            label: "FDA Botox Cosmetic label (example citation)",
            href: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/103000s5332lbl.pdf",
          },
        ],
        lastReviewed: "2026-12-01",
        reviewedBySlug: "dr-alex-smith-md",
      },
    },
  ],
  team: [
    {
      slug: "dr-alex-smith-md",
      name: "Dr. Alex Smith, MD",
      credentials: "MD",
      jobTitle: "Medical Director",
      h1: "Dr. Alex Smith, MD — Example City, ST",
      title: "Dr. Alex Smith, MD | Example Aesthetics",
      description: "EXAMPLE Medical Director bio. Replace with verified credentials, license, and NPI.",
      capsule:
        "Dr. Alex Smith, MD is the EXAMPLE Medical Director for this med spa preset. Replace this capsule with the physician's verified name, board certification, state license, and NPI. Do not publish placeholder identifiers on a live client site.",
      bio: ["EXAMPLE biography. Use only credentials the client documents."],
      specialties: ["EXAMPLE specialty"],
      knowsAbout: ["Botox Cosmetic"],
      schemaType: "Physician",
      npi: "0000000000",
      licenseLabel: "Example State Medical License",
      licenseNumber: "PLACEHOLDER",
      imageInitials: "AS",
    },
  ],
  reviews: {
    ratingValue: "0.0",
    reviewCount: 0,
    sourceLabel: "EXAMPLE",
    note: "Replace with a verified rating. Never invent reviews.",
  },
  homepageFaqs: [
    {
      question: "Is this a live med spa website?",
      answer: "No. This is the FollowThruOps med spa example preset. Swap in verified client facts before launch.",
    },
    {
      question: "What belongs on every clinical treatment page?",
      answer:
        "A Medical Director review badge, Good Faith Exam disclosure, risks and contraindications, HTML pricing, and 4–6 visible FAQs.",
    },
    {
      question: "Can we invent a Medical Director NPI for the mockup?",
      answer: "No. Publish license numbers and NPIs only from verified client records.",
    },
    {
      question: "Where do before-and-after photos go?",
      answer:
        "Only with written HIPAA marketing authorization, consistent photography, a timeframe label, and a typical-results statement.",
    },
  ],
  policies: {
    cancellationHours: 24,
    cancellationSummary: "EXAMPLE cancellation policy — replace with the clinic's verified terms.",
    cancellationDetail: ["EXAMPLE policy text."],
    noShow: "EXAMPLE no-show policy.",
    lateArrival: "EXAMPLE late-arrival policy.",
    communication: "EXAMPLE communication policy.",
  },
  booking: {
    provider: "demo",
    providerLabel: "Demo scheduler",
    providerUrl: "https://examplemedspa.com/book/",
    embedAllowed: false,
    embedNote: "Connect the client's real booking vendor during delivery.",
    modalTitle: "Book a consultation",
    demoDisclaimer: "EXAMPLE scheduler.",
  },
  medicalDirector: {
    name: "Dr. Alex Smith, MD",
    credentials: "MD",
    licenseState: "ST",
    licenseNumber: "PLACEHOLDER",
    npi: "0000000000",
    lastReviewed: "December 2026",
    slug: "dr-alex-smith-md",
  },
  llmsNotes: [
    "EXAMPLE preset only. Replace every identifier before publishing a client site.",
  ],
};

export default medspaExampleConfig;

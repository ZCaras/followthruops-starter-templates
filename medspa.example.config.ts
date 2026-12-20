import type { ClientConfig } from "./src/lib/types";

/**
 * Neutral med spa demo for /examples/medspa/.
 * Replace every field with the client's verified facts before launch.
 * Do not invent NPIs, license numbers, prices, reviews, or provider names.
 * Leave unpublished fields empty; visitor pages hide empty slots.
 */
export const medspaExampleConfig: ClientConfig = {
  vertical: "medspa",
  siteUrl: "https://followthruops-starter-templates.vercel.app",
  locale: "en-US",
  wordmark: {
    name: "Lumen",
    subtitle: "Aesthetics",
  },
  ctaLabel: "Book a consult",
  business: {
    name: "Lumen Aesthetics",
    legalName: "Lumen Aesthetics",
    tagline: "Consultation-first aesthetic treatments",
    description:
      "Lumen Aesthetics offers consultation-first aesthetic treatments, including Botox, fillers, HydraFacial, and laser.",
    phoneDisplay: "",
    phoneTel: "",
    email: "",
    address: {
      streetAddress: "",
      addressLocality: "",
      addressRegion: "",
      postalCode: "",
      addressCountry: "US",
    },
    hours: [],
    hoursNote: "",
    priceRange: "",
    areaServed: [],
    sameAs: [],
    logoPath: "/favicon.svg",
    imagePath: "/images/medspa-hero.webp",
  },
  brand: {
    ground: "#ffffff",
    card: "#ffffff",
    border: "#d5e0ea",
    ink: "#231f20",
    body: "#5f6368",
    accent: "#a3bfdb",
    accentHover: "#8eafd0",
    onAccent: "#231f20",
    chip: "#d5e0ea",
    band: "#d5e0ea",
    displayFont: '"Plus Jakarta Sans", "Segoe UI", sans-serif',
    bodyFont: '"Plus Jakarta Sans", "Segoe UI", sans-serif',
  },
  nav: [
    { label: "Treatments", href: "/examples/medspa/#treatments" },
    { label: "Consult", href: "/examples/medspa/#consult" },
    { label: "Visit", href: "/examples/medspa/#visit" },
    { label: "FAQ", href: "/examples/medspa/#faq" },
  ],
  hero: {
    h1: "Aesthetic care planned in",
    h1Italic: "a calm consult",
    subhead: "Botox, fillers, HydraFacial, and laser, with a consultation before treatment.",
    image: "/images/medspa-hero.webp",
    imageAlt: "Provider applying a hydrating serum during a facial treatment in a bright clinic room",
    imageWidth: 1600,
    imageHeight: 900,
  },
  proofChips: [],
  approach: {
    kicker: "Clinic approach",
    title: "Consultation first, then a treatment plan",
    body: [
      "A first visit is used to talk through goals, review whether a treatment is appropriate, and explain what happens next. Prescription treatments wait for a qualified exam.",
      "If treatment is a fit, the clinic confirms the plan and aftercare before anything is booked.",
    ],
    image: "/images/medspa-consult.webp",
    imageAlt: "Provider reviewing a treatment plan with a client during a consultation",
    imageWidth: 1400,
    imageHeight: 1050,
  },
  consultationSteps: [
    {
      title: "Book a consultation",
      body: "Share what you want to address and any timing questions. The consult is the first step, not a treatment appointment.",
    },
    {
      title: "Review candidacy",
      body: "A qualified provider examines you before prescription treatment and explains risks, aftercare, and whether to proceed.",
    },
    {
      title: "Plan the visit",
      body: "If treatment is appropriate, the clinic confirms the plan and aftercare before you book.",
    },
  ],
  homepageCapsule:
    "Lumen Aesthetics presents Botox, fillers, HydraFacial, and laser as consultation-first treatments. A first visit is used to review goals, candidacy, and aftercare before any treatment is booked. Book a consult opens the scheduler in one tap.",
  services: [
    {
      slug: "botox",
      path: "/examples/medspa/treatments/botox/",
      name: "Botox Cosmetic",
      shortName: "Botox",
      category: "Injectables",
      h1: "Botox Cosmetic",
      title: "Botox Cosmetic | Lumen Aesthetics",
      description:
        "Botox Cosmetic at Lumen Aesthetics, discussed in consultation before any treatment is scheduled.",
      capsule:
        "Botox Cosmetic is a prescription neuromodulator treatment used for selected facial lines after a consultation and Good Faith Exam. Treatment happens only after a qualified provider reviews candidacy, risks, and aftercare. Book a consult to confirm whether treatment is appropriate before anything is scheduled.",
      summary:
        "Botox Cosmetic is discussed during consultation. Treatment happens only after a qualified exam and a confirmed plan.",
      whoFor: ["Adults asking about prescription neuromodulator treatment after a consult"],
      whoNotFor: [
        "Anyone advised by a qualified provider to avoid neuromodulator treatment",
        "Anyone seeking emergency medical care",
      ],
      steps: [
        { title: "Consultation", body: "Goals, timing, and questions are reviewed before any treatment plan." },
        { title: "Good Faith Exam", body: "A qualified provider examines the patient before prescription treatment." },
        { title: "Treatment and aftercare", body: "If appropriate, the planned units are administered and aftercare is reviewed." },
      ],
      prices: [],
      faqs: [
        {
          question: "Is a consultation required before Botox?",
          answer: "Yes. Prescription treatments require a consultation and Good Faith Exam before treatment.",
        },
        {
          question: "Who should avoid Botox?",
          answer:
            "Candidacy is confirmed during the exam. Known allergy to ingredients, infection at the site, and certain neuromuscular conditions need provider review.",
        },
      ],
      related: ["dermal-fillers", "hydrafacial", "laser"],
      therapistSlugs: [],
      image: "/images/medspa-hands.webp",
      imageAlt: "Close-up of a facial treatment in a bright clinic setting",
      bookingServiceId: "botox",
      medspa: {
        risks: [
          "Bruising, swelling, headache, or temporary eyelid droop can occur.",
        ],
        contraindications: [
          "Allergy to ingredients, infection at the treatment site, and pregnancy or breastfeeding unless a qualified provider clears treatment.",
        ],
        goodFaithExam:
          "A consultation and Good Faith Exam with a qualified provider is required before prescription treatment.",
        citations: [
          {
            label: "FDA Botox Cosmetic prescribing information",
            href: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/103000s5332lbl.pdf",
          },
        ],
        lastReviewed: "",
        reviewedBySlug: "",
      },
    },
    {
      slug: "dermal-fillers",
      path: "/examples/medspa/treatments/dermal-fillers/",
      name: "Dermal Fillers",
      shortName: "Fillers",
      category: "Injectables",
      h1: "Dermal Fillers",
      title: "Dermal Fillers | Lumen Aesthetics",
      description:
        "Dermal fillers at Lumen Aesthetics, planned after consultation and a qualified exam.",
      capsule:
        "Dermal fillers are injectable treatments used to restore selected facial volume after a consultation and exam. Product choice, amount, and aftercare are confirmed only after a qualified provider reviews candidacy. Book a consult to discuss goals, expected downtime, and whether treatment is appropriate.",
      summary:
        "Filler visits start with a consult. Product choice, amount, and aftercare are confirmed only after a qualified exam.",
      whoFor: ["Adults asking about facial volume treatment after a consult"],
      whoNotFor: [
        "Anyone advised by a qualified provider to avoid filler treatment",
        "Anyone seeking emergency medical care",
      ],
      steps: [
        { title: "Consultation", body: "Goals, facial areas, and timing are reviewed before a plan is made." },
        { title: "Exam and plan", body: "A qualified provider confirms candidacy and explains risks and aftercare." },
        { title: "Treatment", body: "If appropriate, the planned product is placed and aftercare is reviewed." },
      ],
      prices: [],
      faqs: [
        {
          question: "Is a consultation required before fillers?",
          answer: "Yes. Injectable treatments start with a consultation and exam.",
        },
        {
          question: "How do I book?",
          answer: "Use Book a consult to open the on-site scheduler in one tap.",
        },
      ],
      related: ["botox", "hydrafacial", "laser"],
      therapistSlugs: [],
      image: "/images/medspa-consult.webp",
      imageAlt: "Provider reviewing a filler treatment plan during consultation",
      bookingServiceId: "dermal-fillers",
      medspa: {
        risks: [
          "Swelling, bruising, tenderness, or asymmetry can occur.",
        ],
        contraindications: [
          "Infection at the site, certain allergies, and pregnancy or breastfeeding unless a qualified provider clears treatment.",
        ],
        goodFaithExam:
          "A consultation and exam with a qualified provider is required before injectable treatment.",
        citations: [],
        lastReviewed: "",
        reviewedBySlug: "",
      },
    },
    {
      slug: "hydrafacial",
      path: "/examples/medspa/treatments/hydrafacial/",
      name: "HydraFacial",
      shortName: "HydraFacial",
      category: "Skin",
      h1: "HydraFacial",
      title: "HydraFacial | Lumen Aesthetics",
      description:
        "HydraFacial at Lumen Aesthetics, a multi-step facial confirmed during consultation.",
      capsule:
        "HydraFacial is a multi-step facial treatment used to cleanse, extract, and hydrate the skin. The clinic confirms steps, timing, and aftercare during consultation. Book a consult if you are unsure whether this facial is the right starting point for your skin goals.",
      summary:
        "HydraFacial is a device-based facial. The clinic confirms steps, timing, and aftercare during consultation.",
      whoFor: ["Clients asking about a hydrating facial after a skin consult"],
      whoNotFor: [
        "Anyone advised by a qualified provider to delay facial treatments",
        "Anyone with an active skin infection at the treatment site",
      ],
      steps: [
        { title: "Skin consult", body: "The provider reviews skin goals, sensitivities, and recent treatments." },
        { title: "Facial steps", body: "The facial steps are performed as discussed during the consult." },
        { title: "Aftercare", body: "The provider reviews what to avoid and when to resume active skincare." },
      ],
      prices: [],
      faqs: [
        {
          question: "Is HydraFacial right for sensitive skin?",
          answer: "Candidacy is confirmed during the consult.",
        },
        {
          question: "How do I book?",
          answer: "Use Book a consult to open the on-site scheduler in one tap.",
        },
      ],
      related: ["laser", "botox", "dermal-fillers"],
      therapistSlugs: [],
      image: "/images/medspa-hero.webp",
      imageAlt: "Hydrating facial treatment in a bright clinic room",
      bookingServiceId: "hydrafacial",
      medspa: {
        risks: ["Temporary redness or sensitivity can occur."],
        contraindications: ["Active infection, sunburn, or recent procedures that the provider says should delay treatment."],
        goodFaithExam: "A consultation is recommended before a first facial so the provider can confirm the treatment is appropriate.",
        citations: [],
        lastReviewed: "",
        reviewedBySlug: "",
      },
    },
    {
      slug: "laser",
      path: "/examples/medspa/treatments/laser/",
      name: "Laser Treatments",
      shortName: "Laser",
      category: "Skin",
      h1: "Laser Treatments",
      title: "Laser Treatments | Lumen Aesthetics",
      description:
        "Laser treatments at Lumen Aesthetics, planned after a consultation and skin review.",
      capsule:
        "Laser treatments are device-based visits planned after a consultation, including a review of skin type, goals, and aftercare. The clinic confirms whether laser hair removal or laser skin treatment is appropriate before a visit is booked. Book a consult to review candidacy and aftercare.",
      summary:
        "Laser visits start with a consult. The clinic confirms which laser services are offered and whether treatment is appropriate.",
      whoFor: ["Clients asking about laser hair removal or laser skin treatment after a consult"],
      whoNotFor: [
        "Anyone advised by a qualified provider to avoid laser treatment",
        "Anyone with a tan, active infection, or other contraindication the provider identifies",
      ],
      steps: [
        { title: "Consultation", body: "Skin type, goals, and recent sun exposure are reviewed." },
        { title: "Treatment plan", body: "The provider confirms the device, settings approach, and visit count only after assessment." },
        { title: "Aftercare", body: "Sun care and downtime notes are reviewed before you leave." },
      ],
      prices: [],
      faqs: [
        {
          question: "Is a consultation required?",
          answer: "Yes. Laser treatment starts with a consult so candidacy and aftercare can be reviewed.",
        },
        {
          question: "How do I book?",
          answer: "Use Book a consult to open the on-site scheduler in one tap.",
        },
      ],
      related: ["hydrafacial", "botox", "dermal-fillers"],
      therapistSlugs: [],
      image: "/images/medspa-hands.webp",
      imageAlt: "Close-up of a facial treatment used to represent laser skin care",
      bookingServiceId: "laser",
      medspa: {
        risks: ["Redness, swelling, or pigment change can occur."],
        contraindications: ["Recent tanning, certain medications, and active infection need provider review before treatment."],
        goodFaithExam:
          "A consultation with a qualified provider is required before laser treatment. Prescription or medical laser care may also require a Good Faith Exam.",
        citations: [],
        lastReviewed: "",
        reviewedBySlug: "",
      },
    },
  ],
  team: [],
  reviews: {},
  homepageFaqs: [
    {
      question: "Do I need a consultation before treatment?",
      answer:
        "Yes. Prescription treatments require a consultation and Good Faith Exam before treatment.",
    },
    {
      question: "Which treatments are listed?",
      answer: "The menu lists Botox, fillers, HydraFacial, and laser. Each starts with a consultation.",
    },
    {
      question: "What happens at a first visit?",
      answer:
        "A first visit is used to talk through goals, review whether a treatment is appropriate, and explain what happens next.",
    },
    {
      question: "How do I book?",
      answer: "Use Book a consult to open the on-site scheduler in one tap. No extra page sits in between.",
    },
  ],
  policies: {
    cancellationHours: 0,
    cancellationSummary: "",
    cancellationDetail: [],
    noShow: "",
    lateArrival: "",
    communication: "",
  },
  booking: {
    provider: "demo",
    providerLabel: "Demo scheduler",
    providerUrl: "/examples/medspa/",
    embedAllowed: false,
    embedNote: "Connect the client's real booking vendor during delivery. Prefer an on-site overlay.",
    modalTitle: "Book a consultation",
    demoDisclaimer:
      "This preview scheduler does not place a live appointment.",
  },
  llmsNotes: [
    "Lumen Aesthetics is a neutral med spa demo.",
  ],
};

export default medspaExampleConfig;

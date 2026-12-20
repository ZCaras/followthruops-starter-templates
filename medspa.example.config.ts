import type { ClientConfig } from "./src/lib/types";

/**
 * Neutral med spa demo for /examples/medspa/.
 * Replace every field with the client's verified facts before launch.
 * Do not invent NPIs, license numbers, prices, reviews, or provider names.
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
      "Reusable med spa template. Add the client's verified treatments, Medical Director, pricing, hours, and location before launch.",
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
      body: "If treatment is appropriate, the clinic confirms the plan, published pricing if available, and aftercare before you book.",
    },
  ],
  homepageCapsule:
    "Lumen Aesthetics presents Botox, fillers, HydraFacial, and laser as consultation-first treatments. A first visit is used to review goals, candidacy, and aftercare before any treatment is booked. Prices, provider credentials, reviews, hours, and location appear only when the clinic supplies verified details. Book a consult opens the scheduler in one tap.",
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
        "Botox Cosmetic template page. Add verified per-unit pricing and Medical Director review before launch.",
      capsule:
        "Botox Cosmetic is a prescription neuromodulator treatment used for selected facial lines after a consultation and Good Faith Exam. Who performs it, published per-unit pricing, Medical Director credentials, and clinic location appear on this page when the clinic supplies them. Book a consult to confirm candidacy before any treatment is scheduled.",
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
          question: "How is Botox priced?",
          answer: "Publish only the clinic’s verified pricing unit and rate. This demo does not invent a per-unit price.",
        },
        {
          question: "Who performs Botox?",
          answer: "Provider names and credentials appear here only when the clinic documents them.",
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
          "Bruising, swelling, headache, or temporary eyelid droop can occur. Replace this list with Medical Director-approved language.",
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
        "Dermal filler template page. Add verified per-syringe pricing and Medical Director review before launch.",
      capsule:
        "Dermal fillers are injectable treatments used to restore selected facial volume after a consultation and exam. Who performs the treatment, published per-syringe pricing, Medical Director credentials, and clinic location appear on this page when the clinic supplies them. Book a consult to confirm candidacy, expected downtime, and whether treatment is appropriate.",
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
          question: "How are fillers priced?",
          answer: "Publish only the clinic’s verified unit, such as per syringe, and the real rate.",
        },
        {
          question: "What downtime should I expect?",
          answer: "Publish the clinic’s real aftercare guidance. Do not invent recovery timelines.",
        },
        {
          question: "Who performs filler treatments?",
          answer: "Provider names and credentials appear here only when the clinic documents them.",
        },
      ],
      related: ["botox", "hydrafacial", "laser"],
      therapistSlugs: [],
      image: "/images/medspa-consult.webp",
      imageAlt: "Provider reviewing a filler treatment plan during consultation",
      bookingServiceId: "dermal-fillers",
      medspa: {
        risks: [
          "Swelling, bruising, tenderness, or asymmetry can occur. Replace this list with Medical Director-approved language.",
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
        "HydraFacial template page. Add verified session pricing and provider details before launch.",
      capsule:
        "HydraFacial is a multi-step facial treatment used to cleanse, extract, and hydrate the skin. Session length, published price, who performs the treatment, and clinic location appear on this page when the clinic supplies them. Book a consult if you are unsure whether this facial is the right starting point for your skin goals.",
      summary:
        "HydraFacial is a device-based facial. The clinic confirms steps, timing, and aftercare during consultation.",
      whoFor: ["Clients asking about a hydrating facial after a skin consult"],
      whoNotFor: [
        "Anyone advised by a qualified provider to delay facial treatments",
        "Anyone with an active skin infection at the treatment site",
      ],
      steps: [
        { title: "Skin consult", body: "The provider reviews skin goals, sensitivities, and recent treatments." },
        { title: "Facial steps", body: "The published HydraFacial steps are performed as the clinic trains them." },
        { title: "Aftercare", body: "The provider reviews what to avoid and when to resume active skincare." },
      ],
      prices: [],
      faqs: [
        {
          question: "How long is a HydraFacial?",
          answer: "Publish the clinic’s real session length. This demo does not invent a duration.",
        },
        {
          question: "How much does HydraFacial cost?",
          answer: "Prices appear here only after the clinic publishes them.",
        },
        {
          question: "Is HydraFacial right for sensitive skin?",
          answer: "Candidacy is confirmed during the consult. Do not invent suitability claims.",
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
        risks: ["Temporary redness or sensitivity can occur. Replace this with clinic-approved language."],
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
        "Laser treatment template page. Add the clinic’s verified laser services, pricing, and provider details before launch.",
      capsule:
        "Laser treatments are device-based visits planned after a consultation, including a review of skin type, goals, and aftercare. The specific laser services, published prices, provider credentials, and clinic location appear on this page when the clinic supplies them. Book a consult to confirm whether laser hair removal or laser skin treatment is appropriate.",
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
          question: "Which laser treatments does the clinic offer?",
          answer: "List only the laser services the clinic actually provides.",
        },
        {
          question: "How is laser treatment priced?",
          answer: "Publish only the clinic’s verified unit, such as per area or per session, and the real rate.",
        },
        {
          question: "Is a consultation required?",
          answer: "Yes. Laser treatment starts with a consult so candidacy and aftercare can be reviewed.",
        },
        {
          question: "Who performs laser treatments?",
          answer: "Provider names and credentials appear here only when the clinic documents them.",
        },
      ],
      related: ["hydrafacial", "botox", "dermal-fillers"],
      therapistSlugs: [],
      image: "/images/medspa-hands.webp",
      imageAlt: "Close-up of a facial treatment used to represent laser skin care",
      bookingServiceId: "laser",
      medspa: {
        risks: ["Redness, swelling, or pigment change can occur. Replace this with clinic-approved language."],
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
        "Yes. This template starts with a consult. Prescription treatments also require a Good Faith Exam before treatment.",
    },
    {
      question: "Where do prices appear?",
      answer: "Prices appear on treatment cards and pages only after the clinic publishes verified rates.",
    },
    {
      question: "Where do provider credentials and reviews go?",
      answer:
            "Medical Director details, licenses, and reviews appear only when the clinic supplies verified records.",
    },
    {
      question: "How do I book?",
      answer: "Use Book a consult to open the on-site scheduler in one tap. No extra page sits in between.",
    },
    {
      question: "Where do hours and location go?",
      answer:
            "Address, phone, and hours appear after the clinic publishes verified details.",
    },
  ],
  policies: {
    cancellationHours: 0,
    cancellationSummary: "Cancellation terms appear here when the clinic publishes them.",
    cancellationDetail: ["Replace this placeholder with the clinic’s published cancellation terms."],
    noShow: "Replace this placeholder with the clinic’s published no-show policy.",
    lateArrival: "Replace this placeholder with the clinic’s published late-arrival policy.",
    communication: "Replace this placeholder with the clinic’s published communication and privacy notes.",
  },
  booking: {
    provider: "demo",
    providerLabel: "Demo scheduler",
    providerUrl: "/examples/medspa/",
    embedAllowed: false,
    embedNote: "Connect the client's real booking vendor during delivery. Prefer an on-site overlay.",
    modalTitle: "Book a consultation",
    demoDisclaimer:
      "This preview scheduler does not place a live appointment. The clinic’s real booking calendar is connected before launch.",
  },
  llmsNotes: [
    "Neutral med spa demo. Replace the clinic name, NAP, hours, prices, credentials, and reviews with verified client facts.",
    "Do not invent Medical Director names, license numbers, NPIs, or testimonials.",
  ],
};

export default medspaExampleConfig;

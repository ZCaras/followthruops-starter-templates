import type { ClientConfig } from "./src/lib/types";

/**
 * Neutral massage-studio demo for the reusable starter template.
 * Replace every field with the client's verified facts before launch.
 * Do not invent reviews, prices, credentials, hours, or NAP details.
 */
export const clientConfig: ClientConfig = {
  vertical: "massage",
  siteUrl: "https://followthruops-starter-templates.vercel.app",
  locale: "en-US",
  wordmark: {
    name: "Atelier",
    subtitle: "Massage Studio",
  },
  ctaLabel: "Book Now",
  business: {
    name: "Atelier Massage Studio",
    legalName: "Atelier Massage Studio",
    tagline: "Hands-on massage in a calm studio setting",
    description:
      "Reusable massage studio template. Add the client's verified services, hours, location, prices, reviews, and therapist bios before launch.",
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
    imagePath: "/images/hero-treatment.webp",
  },
  brand: {
    ground: "#f7f1e8",
    card: "#fefaef",
    border: "#e4ddd2",
    ink: "#222428",
    body: "#4a4741",
    accent: "#222428",
    accentHover: "#3a3c40",
    onAccent: "#fefaef",
    chip: "#efe6d8",
    displayFont: '"Cormorant Garamond", "Times New Roman", serif',
    bodyFont: '"Plus Jakarta Sans", "Segoe UI", sans-serif',
  },
  nav: [
    { label: "Services", href: "/services/" },
    { label: "Approach", href: "/#approach" },
    { label: "Visit", href: "/#visit" },
    { label: "Pricing", href: "/pricing/" },
  ],
  hero: {
    h1: "Hands-on massage for",
    h1Italic: "how you want to feel",
    subhead: "A calm studio visit with time to talk through what you need, then focused table work.",
    image: "/images/hero-treatment.webp",
    imageAlt: "Therapist providing hands-on massage on a client’s upper back in a quiet treatment room",
    imageWidth: 1600,
    imageHeight: 900,
  },
  proofChips: [],
  approach: {
    kicker: "Studio approach",
    title: "Start with the conversation, then the work",
    body: [
      "Each visit begins with a short check-in about tension, mobility, and how much pressure feels useful. The session is then built around those notes rather than a fixed routine.",
      "You leave with a clear sense of what was worked and whether a follow-up visit would help.",
    ],
    image: "/images/massage-hands.webp",
    imageAlt: "Close-up of hands resting on a linen-covered treatment table in warm daylight",
    imageWidth: 1400,
    imageHeight: 1050,
  },
  homepageCapsule:
    "Atelier Massage Studio offers hands-on table sessions planned around tension, mobility, and rest. The menu lists deep tissue, Swedish, prenatal, and sports massage with session lengths. Published prices, therapist bios, reviews, hours, and the studio address appear on this site when those details are supplied. Book Now opens the scheduler in one tap.",
  services: [
    {
      slug: "deep-tissue-massage",
      path: "/services/deep-tissue-massage/",
      name: "Deep Tissue Massage",
      shortName: "Deep tissue",
      category: "Table work",
      h1: "Deep Tissue Massage",
      title: "Deep Tissue Massage | Atelier Massage Studio",
      description:
        "Deep tissue massage template page. Add the studio’s verified duration, price, and location before launch.",
      capsule:
        "Deep tissue massage is focused table work for muscle tension, restricted movement, and areas that feel overworked. Session length, published price, therapist credentials, and studio location appear on this page when the studio supplies them. Use Book Now to open the on-site scheduler in one tap, then confirm the visit details before you share contact information.",
      summary:
        "Deep tissue sessions use slower, more specific pressure on tight or overworked areas. The therapist adjusts the work after the check-in.",
      whoFor: [
        "Neck, shoulder, back, or hip tension that limits daily movement",
        "Clients who want focused pressure rather than a light relaxation routine",
      ],
      whoNotFor: [
        "Anyone who needs emergency or urgent medical care",
        "Clients whose clinician has advised against massage",
      ],
      steps: [
        {
          title: "Share what feels tight",
          body: "The visit starts with a short conversation about tension, mobility, and pressure preferences.",
        },
        {
          title: "Receive focused table work",
          body: "The therapist works the agreed areas and checks in on pressure as the session continues.",
        },
        {
          title: "Leave with a clear next step",
          body: "You can rebook, ask a follow-up question, or review the studio’s published policies.",
        },
      ],
      prices: [
        { label: "60-minute session", durationMinutes: 60, price: null },
        { label: "90-minute session", durationMinutes: 90, price: null },
      ],
      faqs: [
        {
          question: "How long is a deep tissue session?",
          answer:
            "This template lists 60-minute and 90-minute options. Replace those durations with the studio’s published menu.",
        },
        {
          question: "How much does deep tissue massage cost?",
          answer:
            "Prices appear here only after the studio publishes them. Until then, the menu says the rate is confirmed at booking.",
        },
        {
          question: "What should I share before the session?",
          answer:
            "Tell the therapist about injuries, pressure preferences, and any areas you want to avoid.",
        },
        {
          question: "How do I book?",
          answer: "Use Book Now to open the on-site scheduler. No extra booking page sits in between.",
        },
      ],
      related: ["swedish-massage", "sports-massage", "prenatal-massage"],
      therapistSlugs: [],
      image: "/images/hero-treatment.webp",
      imageAlt: "Hands-on deep tissue massage session",
      bookingServiceId: "deep-tissue-massage",
    },
    {
      slug: "swedish-massage",
      path: "/services/swedish-massage/",
      name: "Swedish Massage",
      shortName: "Swedish",
      category: "Table work",
      h1: "Swedish Massage",
      title: "Swedish Massage | Atelier Massage Studio",
      description:
        "Swedish massage template page. Add the studio’s verified duration, price, and location before launch.",
      capsule:
        "Swedish massage is a full-body table session with longer strokes and lighter to medium pressure, often chosen when the goal is ease rather than deep focused work. Session length, published price, therapist credentials, and studio location appear on this page when the studio supplies them. Use Book Now to open the on-site scheduler in one tap.",
      summary:
        "Swedish massage uses flowing strokes across larger areas of the body. Pressure stays conversational and can be adjusted during the visit.",
      whoFor: [
        "Clients who want a full-body session with lighter or medium pressure",
        "Anyone looking for a quieter visit focused on ease and rest",
      ],
      whoNotFor: [
        "Anyone who needs emergency or urgent medical care",
        "Clients whose clinician has advised against massage",
      ],
      steps: [
        {
          title: "Confirm pressure and focus",
          body: "The therapist asks whether you want a full-body session and how firm the work should feel.",
        },
        {
          title: "Receive the table session",
          body: "Longer strokes move across the agreed areas, with time to adjust pressure.",
        },
        {
          title: "Close the visit",
          body: "You can rebook or ask how the studio prefers to handle follow-up questions.",
        },
      ],
      prices: [
        { label: "60-minute session", durationMinutes: 60, price: null },
        { label: "90-minute session", durationMinutes: 90, price: null },
      ],
      faqs: [
        {
          question: "How is Swedish massage different from deep tissue?",
          answer:
            "Swedish work usually covers more of the body with longer strokes. Deep tissue spends more time on specific tight areas.",
        },
        {
          question: "How much does Swedish massage cost?",
          answer:
            "Prices appear here only after the studio publishes them. Until then, the menu says the rate is confirmed at booking.",
        },
        {
          question: "Can I ask for lighter pressure?",
          answer: "Yes. Share your pressure preference at the start and again during the session.",
        },
        {
          question: "How do I book?",
          answer: "Use Book Now to open the on-site scheduler with this service ready to select.",
        },
      ],
      related: ["deep-tissue-massage", "prenatal-massage", "sports-massage"],
      therapistSlugs: [],
      bookingServiceId: "swedish-massage",
    },
    {
      slug: "prenatal-massage",
      path: "/services/prenatal-massage/",
      name: "Prenatal Massage",
      shortName: "Prenatal",
      category: "Specialty",
      h1: "Prenatal Massage",
      title: "Prenatal Massage | Atelier Massage Studio",
      description:
        "Prenatal massage template page. Add the studio’s verified duration, price, positioning options, and location before launch.",
      capsule:
        "Prenatal massage is table work adapted for pregnancy comfort, including positioning choices the studio actually offers. Session length, published price, therapist training, and studio location appear on this page when the studio supplies them. Use Book Now to open the on-site scheduler in one tap, and share trimester details when you book.",
      summary:
        "Prenatal sessions are planned around comfort and positioning. The studio confirms trimester guidance and positioning options when you book.",
      whoFor: [
        "Pregnant clients who want massage adapted for comfort",
        "Clients with back, hip, or shoulder tension during pregnancy",
      ],
      whoNotFor: [
        "Anyone advised by a prenatal clinician to avoid massage",
        "Clients seeking emergency obstetric care",
      ],
      steps: [
        {
          title: "Share trimester and comfort needs",
          body: "The therapist confirms positioning preferences and any clinician guidance.",
        },
        {
          title: "Choose a comfortable position",
          body: "Use only the positioning options the studio publishes for prenatal visits.",
        },
        {
          title: "Receive the session",
          body: "The work is tailored to pregnancy comfort, with time for questions before you leave.",
        },
      ],
      prices: [
        { label: "60-minute session", durationMinutes: 60, price: null },
        { label: "90-minute session", durationMinutes: 90, price: null },
      ],
      faqs: [
        {
          question: "When can prenatal massage start?",
          answer:
            "Publish the studio’s real trimester guidance here. Do not invent a start date or clinical claim.",
        },
        {
          question: "How much does prenatal massage cost?",
          answer:
            "Prices appear here only after the studio publishes them. Until then, the menu says the rate is confirmed at booking.",
        },
        {
          question: "What positioning is available?",
          answer:
            "List only the positioning options the studio actually offers, such as side-lying or a published cushioning system.",
        },
        {
          question: "How do I book?",
          answer: "Use Book Now and share trimester details with the studio when you confirm the visit.",
        },
      ],
      related: ["swedish-massage", "deep-tissue-massage", "sports-massage"],
      therapistSlugs: [],
      bookingServiceId: "prenatal-massage",
    },
    {
      slug: "sports-massage",
      path: "/services/sports-massage/",
      name: "Sports Massage",
      shortName: "Sports",
      category: "Specialty",
      h1: "Sports Massage",
      title: "Sports Massage | Atelier Massage Studio",
      description:
        "Sports massage template page. Add the studio’s verified duration, price, and location before launch.",
      capsule:
        "Sports massage is table work planned around training load, recovery, and areas that feel restricted after activity. Session length, published price, therapist credentials, and studio location appear on this page when the studio supplies them. Use Book Now to open the on-site scheduler in one tap, then confirm timing around training or events.",
      summary:
        "Sports sessions focus on the areas affected by training or repetitive activity. The therapist confirms goals before the work begins.",
      whoFor: [
        "Clients recovering from training load or repetitive activity",
        "Anyone who wants massage planned around movement and recovery",
      ],
      whoNotFor: [
        "Anyone who needs emergency or urgent medical care",
        "Clients whose clinician has advised against massage",
      ],
      steps: [
        {
          title: "Describe training and goals",
          body: "Share recent activity, sore areas, and whether the visit is for recovery or maintenance.",
        },
        {
          title: "Receive focused work",
          body: "The therapist works the agreed areas and adjusts pressure as needed.",
        },
        {
          title: "Plan the next visit",
          body: "Rebook if the studio offers a follow-up cadence, or leave with the published aftercare notes.",
        },
      ],
      prices: [
        { label: "60-minute session", durationMinutes: 60, price: null },
        { label: "90-minute session", durationMinutes: 90, price: null },
      ],
      faqs: [
        {
          question: "How much does sports massage cost?",
          answer:
            "Prices appear here only after the studio publishes them. Until then, the menu says the rate is confirmed at booking.",
        },
        {
          question: "Should I book before or after training?",
          answer:
            "Publish the studio’s real timing guidance here. Do not invent recovery claims.",
        },
        {
          question: "What should I wear?",
          answer: "Follow the studio’s published clothing guidance for table sessions.",
        },
        {
          question: "How do I book?",
          answer: "Use Book Now to open the on-site scheduler in one tap.",
        },
      ],
      related: ["deep-tissue-massage", "swedish-massage", "prenatal-massage"],
      therapistSlugs: [],
      bookingServiceId: "sports-massage",
    },
  ],
  team: [],
  reviews: {},
  homepageFaqs: [
    {
      question: "How do I book a massage?",
      answer:
        "Use Book Now to open the on-site scheduler in one tap. There is no extra page between the button and the booking steps.",
    },
    {
      question: "Where do prices appear?",
      answer:
        "Durations are listed on the service menu. Prices appear only after the studio publishes them.",
    },
    {
      question: "Where do reviews and therapist bios go?",
      answer:
            "Reviews and therapist bios appear on this site when the studio publishes verified quotes and credentials.",
    },
    {
      question: "Where do hours and location go?",
      answer:
            "Address, phone, and hours appear in the visit section and footer when the studio publishes them.",
    },
    {
      question: "Can this template add a membership?",
      answer:
            "A membership section appears only when the studio offers one and publishes its terms.",
    },
  ],
  policies: {
    cancellationHours: 0,
    cancellationSummary: "Cancellation terms appear here when the studio publishes them.",
    cancellationDetail: [
      "Replace this placeholder with the studio’s published cancellation window and any fees.",
    ],
    noShow: "Replace this placeholder with the studio’s published no-show policy.",
    lateArrival: "Replace this placeholder with the studio’s published late-arrival policy.",
    communication:
      "Replace this placeholder with the studio’s published communication and privacy notes.",
  },
  booking: {
    provider: "demo",
    providerLabel: "Demo scheduler",
    providerUrl: "/book/",
    embedAllowed: false,
    embedNote: "Connect the client's real booking vendor during delivery. Prefer an on-site overlay.",
    modalTitle: "Book a visit",
    demoDisclaimer:
      "This preview scheduler does not place a live appointment. The studio’s real booking calendar is connected before launch.",
  },
  llmsNotes: [
    "Neutral massage demo. Replace the studio name, NAP, hours, prices, reviews, and bios with verified client facts.",
    "Do not invent ratings, testimonials, credentials, or membership terms.",
  ],
};

export default clientConfig;

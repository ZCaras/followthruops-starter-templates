import type { ClientConfig } from "./src/lib/types";

/**
 * Neutral massage-studio demo for the reusable starter template.
 * Replace every field with the client's verified facts before launch.
 * Do not invent reviews, prices, credentials, hours, or NAP details.
 * Leave unpublished fields empty; visitor pages hide empty slots.
 */
export const clientConfig: ClientConfig = {
  look: "color",
  previewLooks: true,
  offers: [
    {
      slug: "first-visit",
      title: "Find the right massage | Atelier Massage Studio",
      description: "Tell the studio what feels tight and get help choosing your first massage.",
      h1: "Not sure which massage to book?",
      subhead: "Tell us what feels tight. We will help you pick the right session.",
      ctaLabel: "Help me choose",
      image: "/images/draft/massage-detail.webp",
      imageAlt: "Close-up of a therapist working on a client’s shoulder",
      imageWidth: 1536,
      imageHeight: 1024,
      included: [
        "Help choosing between deep tissue, Swedish, prenatal and sports massage",
        "A 60 or 90 minute session, your choice",
        "A short check-in before any table work starts",
      ],
      steps: [
        { title: "Send the form", body: "Your name, your number and what feels tight." },
        { title: "Hear back from the studio", body: "We suggest a session that fits." },
        { title: "Pick your time", body: "Book it, or ask us anything first." },
      ],
      faqs: [
        { question: "Do I have to book?", answer: "No. Ask your question first and decide after." },
        { question: "How long is a session?", answer: "The menu lists 60-minute and 90-minute options." },
      ],
      formTitle: "What feels tight?",
      formAction: "",
      thanks: "Thanks. On a real site, this goes to the studio.",
    },
  ],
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
      "Atelier Massage Studio offers hands-on table sessions planned around tension, mobility, and rest.",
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
    imagePath: "/images/draft/massage-hero.webp",
  },
  // Add the client's logo color here: { color: "#4b2340" }. Empty keeps the look's own colors.
  brand: {},
  nav: [
    { label: "Services", href: "/services/" },
    { label: "Approach", href: "/#approach" },
    { label: "FAQ", href: "/#faq" },
    { label: "Visit", href: "/#visit" },
  ],
  hero: {
    h1: "Hands-on massage",
    h1Italic: "for how you want to feel",
    subhead: "A calm studio visit with time to talk through what you need, then focused table work.",
    image: "/images/draft/massage-hero.webp",
    imageAlt: "Therapist pressing both hands into a client’s back in a sunlit treatment room",
    imageWidth: 1536,
    imageHeight: 1024,
    imageTall: "/images/draft/massage-hero-tall.webp",
  },
  proofChips: [],
  approach: {
    kicker: "Studio approach",
    title: "Start with the conversation, then the work",
    body: [
      "Each visit begins with a short check-in about tension, mobility, and how much pressure feels useful. The session is then built around those notes rather than a fixed routine.",
      "You leave with a clear sense of what was worked and whether a follow-up visit would help.",
    ],
    image: "/images/draft/massage-room.webp",
    imageAlt: "The empty treatment room with a made-up massage table and morning light",
    imageWidth: 1536,
    imageHeight: 1024,
  },
  homepageCapsule:
    "Atelier Massage Studio offers hands-on table sessions planned around tension, mobility, and rest. The menu lists deep tissue, Swedish, prenatal, and sports massage with 60-minute and 90-minute options. Each visit begins with a short check-in, then focused table work.",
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
        "Deep tissue massage with 60-minute and 90-minute sessions at Atelier Massage Studio.",
      capsule:
        "Deep tissue massage is focused table work for muscle tension, restricted movement, and areas that feel overworked. Sessions use slower, more specific pressure, and the therapist adjusts the work after a short check-in about tension, mobility, and how much pressure feels useful. The menu lists 60-minute and 90-minute options. Book a session when you are ready.",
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
          body: "You can rebook, ask a follow-up question, or review the studio’s visit notes.",
        },
      ],
      prices: [
        { label: "60-minute session", durationMinutes: 60, price: null },
        { label: "90-minute session", durationMinutes: 90, price: null },
      ],
      faqs: [
        {
          question: "How long is a deep tissue session?",
          answer: "The menu lists 60-minute and 90-minute options for this service.",
        },
        {
          question: "What should I share before the session?",
          answer:
            "Tell the therapist about injuries, pressure preferences, and any areas you want to avoid.",
        },
        {
          question: "How do I book?",
          answer: "Tap Book Now, choose this massage, and pick a time that works for you.",
        },
      ],
      related: ["swedish-massage", "sports-massage", "prenatal-massage"],
      therapistSlugs: [],
      image: "/images/draft/massage-detail.webp",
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
        "Swedish massage with 60-minute and 90-minute sessions at Atelier Massage Studio.",
      capsule:
        "Swedish massage is a full-body table session with longer strokes and lighter to medium pressure, often chosen when the goal is ease rather than deep focused work. The therapist confirms pressure at the start and can adjust it during the visit. The menu lists 60-minute and 90-minute options. Book a session when you are ready.",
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
          question: "Can I ask for lighter pressure?",
          answer: "Yes. Share your pressure preference at the start and again during the session.",
        },
        {
          question: "How do I book?",
          answer: "Tap Book Now, choose Swedish massage, and pick a time that works for you.",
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
        "Prenatal massage planned around comfort and positioning, with 60-minute and 90-minute sessions.",
      capsule:
        "Prenatal massage is table work adapted for pregnancy comfort, including positioning choices confirmed with the studio. Sessions are planned around how you want to rest on the table, with time to share trimester details and any clinician guidance. The menu lists 60-minute and 90-minute options. Book a session when you are ready.",
      summary:
        "Prenatal sessions are planned around comfort and positioning. Share trimester details and any clinician guidance when you book.",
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
          body: "The therapist helps you settle into a position that feels supported for the session.",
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
          question: "What should I share when I book?",
          answer: "Share trimester details and any clinician guidance with the studio when you confirm the visit.",
        },
        {
          question: "How do I book?",
          answer: "Tap Book Now, then share trimester details with the studio when you confirm the visit.",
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
        "Sports massage planned around training load and recovery, with 60-minute and 90-minute sessions.",
      capsule:
        "Sports massage is table work planned around training load, recovery, and areas that feel restricted after activity. The therapist confirms goals before the work begins and focuses on the areas affected by training or repetitive movement. The menu lists 60-minute and 90-minute options. Book a session when you are ready.",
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
          body: "Rebook if you want a follow-up session, or leave with any aftercare notes from the visit.",
        },
      ],
      prices: [
        { label: "60-minute session", durationMinutes: 60, price: null },
        { label: "90-minute session", durationMinutes: 90, price: null },
      ],
      faqs: [
        {
          question: "What should I share before the session?",
          answer: "Share recent activity, sore areas, and whether the visit is for recovery or maintenance.",
        },
        {
          question: "How do I book?",
          answer: "Tap Book Now, choose sports massage, and pick a time that works for you.",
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
        "Tap Book Now, choose the massage you want, and pick a time that works for you.",
    },
    {
      question: "How long are the sessions?",
      answer: "The service menu lists 60-minute and 90-minute options for each massage.",
    },
    {
      question: "What happens at the start of a visit?",
      answer:
        "Each visit begins with a short check-in about tension, mobility, and how much pressure feels useful.",
    },
    {
      question: "Which services are on the menu?",
      answer: "The menu lists deep tissue, Swedish, prenatal, and sports massage.",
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
    providerUrl: "/book/",
    embedAllowed: false,
    embedNote: "Connect the client's real booking vendor during delivery. Prefer an on-site overlay.",
    modalTitle: "Book a visit",
    demoDisclaimer:
      "This preview scheduler does not place a live appointment.",
  },
  llmsNotes: [
    "Atelier Massage Studio is a neutral massage demo.",
  ],
};

export default clientConfig;

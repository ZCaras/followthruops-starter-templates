import type { ClientConfig } from "./src/lib/types";

/**
 * Active client: BodyPoint Clinical Massage (Rapid City, SD).
 * Fast Pre-Sale Clickable Mockup — verified facts only, audited Dec 19, 2026
 * from https://bodypointmassage.com/ and the studio Vagaro listing.
 *
 * Swap this file (or point `src/lib/config.ts` at another preset) to launch a
 * new massage studio or med spa site. See README.md.
 */
export const clientConfig: ClientConfig = {
  vertical: "massage",
  siteUrl: "https://bodypointmassage.com",
  locale: "en-US",
  business: {
    name: "BodyPoint Clinical Massage",
    legalName: "BodyPoint Clinical Massage",
    tagline: "Clinical massage and Rapid Neurofascial Reset in Rapid City, SD",
    description:
      "Clinical and therapeutic massage, Rapid Neurofascial Reset (Rapid NFR), prenatal and postpartum massage, and birth doula support in Rapid City, SD.",
    phoneDisplay: "605-702-6424",
    phoneTel: "6057026424",
    email: "hello@bodypointmassage.com",
    address: {
      streetAddress: "2525 W Main St, #211",
      addressLocality: "Rapid City",
      addressRegion: "SD",
      postalCode: "57702",
      addressCountry: "US",
      landmark: "Clocktower Plaza",
    },
    geo: {
      latitude: 44.081586,
      longitude: -103.26175,
    },
    hours: [
      {
        days: ["Monday", "Tuesday"],
        opens: "08:00",
        closes: "18:00",
        label: "Mon & Tue 8am to 6pm",
      },
      {
        days: ["Wednesday", "Thursday"],
        opens: "08:00",
        closes: "17:00",
        label: "Wed & Thu 8am to 5pm",
      },
      {
        days: ["Friday"],
        opens: "08:00",
        closes: "16:00",
        label: "Fri 8am to 4pm",
      },
    ],
    hoursNote: "Closed Saturday and Sunday.",
    priceRange: "$40-$135",
    areaServed: ["Rapid City"],
    sameAs: [
      "https://www.facebook.com/BodyPointMassageSD/",
      "https://www.instagram.com/bodypointmassagesd/",
      "https://www.vagaro.com/bodypointmassage",
    ],
    logoPath: "/favicon.svg",
    imagePath: "/images/hero-treatment.webp",
  },
  brand: {
    ground: "#F7F4EF",
    card: "#FFFFFF",
    border: "#E4DDD3",
    ink: "#1A2B29",
    body: "#465855",
    accent: "#26534D",
    accentHover: "#1C403C",
    onAccent: "#FFFFFF",
    chip: "#E7F0EE",
    displayFont: '"Cormorant Garamond", "Times New Roman", serif',
    bodyFont: '"Plus Jakarta Sans", "Segoe UI", sans-serif',
  },
  nav: [
    { label: "Services", href: "/services/" },
    { label: "Rapid NFR", href: "/services/rapid-nfr/" },
    { label: "Doula", href: "/doula-services/" },
    { label: "Team", href: "/team/" },
    { label: "Pricing", href: "/pricing/" },
  ],
  hero: {
    h1: "Clinical Massage & Rapid NFR in Rapid City, SD",
    subhead:
      "Licensed therapists help you target pain, restore mobility, and get back to daily life.",
    image: "/images/hero-treatment.webp",
    imageAlt:
      "Therapist providing hands-on clinical massage on a client’s upper back in a calm treatment room",
    imageWidth: 1600,
    imageHeight: 900,
  },
  proofChips: [
    "4.9★ · 119 Google Reviews",
    "Licensed LMTs",
    "Call or Text 605-702-6424",
  ],
  services: [
    {
      slug: "therapeutic-massage",
      path: "/services/therapeutic-massage/",
      name: "Therapeutic Massage",
      shortName: "Therapeutic",
      h1: "Therapeutic Massage in Rapid City, SD",
      title: "Therapeutic Massage in Rapid City, SD | BodyPoint Clinical Massage",
      description:
        "Customized therapeutic massage in Rapid City, SD. 60 minutes $90, 90 minutes $135. Packages of 6 available. Licensed LMTs.",
      capsule:
        "Therapeutic massage at BodyPoint Clinical Massage in Rapid City, SD is a customized session blending deep tissue, myofascial release, Swedish relaxation, and trigger point therapy. Licensed massage therapists provide 60-minute visits for $90 and 90-minute visits for $135. Book in one tap on this site, or call or text 605-702-6424.",
      summary:
        "Each therapeutic massage is built around your needs, from easing shoulder tension to improving mobility in tight or overworked areas. The session can include deep tissue, myofascial release, Swedish relaxation, and trigger point therapy.",
      whoFor: [
        "Neck, shoulder, back, or hip tension that limits daily movement",
        "Clients who want clinical work rather than a generic relaxation routine",
        "People recovering from overuse, desk work, or training load",
      ],
      whoNotFor: [
        "Anyone who needs emergency or urgent medical care",
        "Clients who cannot give 24-hour notice and still expect a full reserved session",
      ],
      steps: [
        {
          title: "Arrive and share what hurts",
          body: "Your therapist asks about pain, mobility limits, and goals so the session can be customized.",
        },
        {
          title: "Receive customized bodywork",
          body: "The therapist blends techniques such as deep tissue, myofascial release, Swedish work, and trigger point therapy.",
        },
        {
          title: "Leave with a clear next step",
          body: "You can rebook, ask about a 6-session package, or call or text 605-702-6424 with follow-up questions.",
        },
      ],
      prices: [
        {
          label: "60-minute session",
          durationMinutes: 60,
          price: 90,
          packageLabel: "Package of 6 · 60-minute sessions",
          packagePrice: 450,
          packageSessions: 6,
        },
        {
          label: "90-minute session",
          durationMinutes: 90,
          price: 135,
          packageLabel: "Package of 6 · 90-minute sessions",
          packagePrice: 675,
          packageSessions: 6,
        },
      ],
      faqs: [
        {
          question: "How much does therapeutic massage cost in Rapid City?",
          answer:
            "A 60-minute therapeutic massage is $90 and a 90-minute session is $135. A package of six 60-minute sessions is $450, and a package of six 90-minute sessions is $675.",
        },
        {
          question: "What techniques are used in a therapeutic massage?",
          answer:
            "Sessions are customized and may blend deep tissue, myofascial release, Swedish relaxation, and trigger point therapy based on your pain, tension, and mobility goals.",
        },
        {
          question: "Who performs therapeutic massage at BodyPoint?",
          answer:
            "Licensed massage therapists Amberley Hardwick, LMT, CD and Margie Reginelli, LMT provide therapeutic massage. Amberley offers women’s-only massage; Rapid NFR is available for men and women.",
        },
        {
          question: "What is the cancellation policy?",
          answer:
            "Please provide 24-hour notice to cancel. Without 24-hour notice, 50% of the scheduled service is billed. No-shows are charged 100% of the scheduled service.",
        },
        {
          question: "How do I book a therapeutic massage?",
          answer:
            "Use Book Now on this site to open the scheduler in one tap, or call or text 605-702-6424.",
        },
      ],
      related: ["prenatal-massage", "postpartum-massage", "rapid-nfr"],
      therapistSlugs: ["amberley-hardwick", "margie-reginelli"],
      image: "/images/hero-treatment.webp",
      imageAlt: "Hands-on therapeutic massage session",
      bookingServiceId: "therapeutic-massage",
    },
    {
      slug: "prenatal-massage",
      path: "/services/prenatal-massage/",
      name: "Prenatal Massage",
      shortName: "Prenatal",
      h1: "Prenatal Massage in Rapid City, SD",
      title: "Prenatal Massage in Rapid City, SD | BodyPoint Clinical Massage",
      description:
        "Prenatal massage in Rapid City, SD for pregnancy discomfort. 60 minutes $90, 90 minutes $135. Side-lying or cushioned face-down options.",
      capsule:
        "Prenatal massage at BodyPoint Clinical Massage in Rapid City, SD is a full-body session for pregnancy, offered from the first through third trimester. Amberley Hardwick, LMT, CD is a prenatal massage specialist. Sessions are 60 minutes for $90 or 90 minutes for $135. Book now, or call or text 605-702-6424.",
      summary:
        "Prenatal massage is therapeutic work for the mother-to-be. It is designed to ease pregnancy-related stress and tension, with positioning options that include a cushioning system for face-down work or side-lying.",
      whoFor: [
        "Pregnant clients from the first through third trimester",
        "Mothers-to-be with back, hip, or shoulder discomfort",
        "Clients who want regular massage throughout pregnancy",
      ],
      whoNotFor: [
        "Anyone advised by a prenatal clinician to avoid massage",
        "Clients seeking labor support only — see Doula Services for birth doula care",
      ],
      steps: [
        {
          title: "Share trimester and comfort needs",
          body: "Your therapist confirms positioning preferences and any pregnancy-related precautions.",
        },
        {
          title: "Choose side-lying or cushioned face-down",
          body: "A cushioning system can allow face-down positioning, or you may stay side-lying. You choose.",
        },
        {
          title: "Receive a full-body prenatal session",
          body: "The massage is tailored to pregnancy needs, with time to ask questions before you leave.",
        },
      ],
      prices: [
        {
          label: "60-minute session",
          durationMinutes: 60,
          price: 90,
          packageLabel: "Package of 6 · 60-minute sessions",
          packagePrice: 450,
          packageSessions: 6,
        },
        {
          label: "90-minute session",
          durationMinutes: 90,
          price: 135,
          packageLabel: "Package of 6 · 90-minute sessions",
          packagePrice: 675,
          packageSessions: 6,
        },
      ],
      faqs: [
        {
          question: "How much does prenatal massage cost in Rapid City?",
          answer:
            "A 60-minute prenatal massage is $90 and a 90-minute session is $135. Packages of six 60-minute sessions are $450, and packages of six 90-minute sessions are $675.",
        },
        {
          question: "When can I start prenatal massage?",
          answer:
            "BodyPoint offers prenatal massage from the first through third trimester. Tell your therapist your trimester and any clinician guidance when you book.",
        },
        {
          question: "Can I lie face down during prenatal massage?",
          answer:
            "Yes. There is an option to use a cushioning system that allows you to lie face down, or you may stay side-lying. You choose.",
        },
        {
          question: "Who performs prenatal massage?",
          answer:
            "Amberley Hardwick, LMT, CD is a prenatal massage specialist and certified birth doula. Call or text 605-702-6424 if you want to confirm therapist availability.",
        },
        {
          question: "How do I book prenatal massage?",
          answer:
            "Tap Book Now to open the on-site scheduler with prenatal massage preselected, or call or text 605-702-6424.",
        },
      ],
      related: ["postpartum-massage", "therapeutic-massage", "rapid-nfr"],
      therapistSlugs: ["amberley-hardwick"],
      bookingServiceId: "prenatal-massage",
      notes: [
        "Birth doula clients receive 15% off massage through pregnancy and 6 weeks after birth, as published on the Doula Services page.",
      ],
    },
    {
      slug: "postpartum-massage",
      path: "/services/postpartum-massage/",
      name: "Postpartum Massage",
      shortName: "Postpartum",
      h1: "Postpartum Massage in Rapid City, SD",
      title: "Postpartum Massage in Rapid City, SD | BodyPoint Clinical Massage",
      description:
        "Postpartum massage in Rapid City, SD to support recovery after childbirth. 60 minutes $90, 90 minutes $135.",
      capsule:
        "Postpartum massage at BodyPoint Clinical Massage in Rapid City, SD supports recovery after childbirth, focusing on the back, shoulders, hips, and abdomen. Licensed massage therapists tailor 60-minute sessions at $90 and 90-minute sessions at $135. Book a postpartum visit in one tap on this site, or call or text 605-702-6424.",
      summary:
        "Postpartum massage is a customized session for recovery after childbirth. It focuses on tension and discomfort in areas affected by pregnancy and delivery, including the back, shoulders, hips, and abdomen.",
      whoFor: [
        "New mothers easing back, hip, shoulder, or abdominal tension",
        "Clients adjusting posture and daily load after birth",
        "Anyone who wants a calm session focused on postpartum recovery",
      ],
      whoNotFor: [
        "Anyone whose clinician has advised against massage during recovery",
        "Clients who need emergency postpartum medical care",
      ],
      steps: [
        {
          title: "Describe how your body feels now",
          body: "Your therapist asks about delivery recovery, feeding posture, sleep, and areas of pain or swelling.",
        },
        {
          title: "Receive customized postpartum work",
          body: "The session is tailored to your body’s needs, whether the focus is tension, posture, or rest.",
        },
        {
          title: "Plan follow-up care",
          body: "You can book another session, ask about a 6-pack, or call or text 605-702-6424.",
        },
      ],
      prices: [
        {
          label: "60-minute session",
          durationMinutes: 60,
          price: 90,
          packageLabel: "Package of 6 · 60-minute sessions",
          packagePrice: 450,
          packageSessions: 6,
        },
        {
          label: "90-minute session",
          durationMinutes: 90,
          price: 135,
          packageLabel: "Package of 6 · 90-minute sessions",
          packagePrice: 675,
          packageSessions: 6,
        },
      ],
      faqs: [
        {
          question: "How much does postpartum massage cost in Rapid City?",
          answer:
            "A 60-minute postpartum massage is $90 and a 90-minute session is $135. Packages of six 60-minute sessions are $450, and packages of six 90-minute sessions are $675.",
        },
        {
          question: "What does postpartum massage focus on?",
          answer:
            "Sessions focus on relieving tension, easing pain, and supporting recovery in areas affected by pregnancy and delivery, such as the back, shoulders, hips, and abdomen.",
        },
        {
          question: "Is postpartum massage customized?",
          answer:
            "Yes. Each session is tailored to your body’s needs, whether the goal is reducing swelling, improving posture, or resting and restoring energy.",
        },
        {
          question: "Do doula clients receive a massage discount after birth?",
          answer:
            "The published Birth Doula Package includes 15% off massage through pregnancy and 6 weeks after birth. Ask when you book if that package applies to you.",
        },
        {
          question: "How do I book postpartum massage?",
          answer:
            "Use Book Now to open the scheduler with postpartum massage selected, or call or text 605-702-6424.",
        },
      ],
      related: ["prenatal-massage", "therapeutic-massage", "rapid-nfr"],
      therapistSlugs: ["amberley-hardwick", "margie-reginelli"],
      bookingServiceId: "postpartum-massage",
    },
    {
      slug: "rapid-nfr",
      path: "/services/rapid-nfr/",
      name: "Rapid NFR (NeuroFascial Reset)",
      shortName: "Rapid NFR",
      navLabel: "Rapid NFR",
      h1: "Rapid NFR in Rapid City, SD",
      title: "Rapid NFR (NeuroFascial Reset) in Rapid City, SD | BodyPoint",
      description:
        "Rapid Neurofascial Reset in Rapid City, SD. Not a massage. 15 min $40, 30 min $65, 60 min $125. Wear stretchy athletic clothing.",
      capsule:
        "Rapid Neurofascial Reset at BodyPoint Clinical Massage in Rapid City, SD is a movement-based treatment for pain and restricted mobility. It is not a massage: clients stay clothed in stretchy athletic wear. Amberley Hardwick, LMT, CD provides Rapid NFR. Sessions are 15 minutes for $40, 30 minutes for $65, or 60 minutes for $125. Book now or call 605-702-6424.",
      summary:
        "Rapid NFR is a movement-based therapeutic technique that addresses the nervous system’s role in pain, tension, and restrictions in muscles, tendons, ligaments, and fascia. Rapid is not a massage. There is no undressing, oil, or lotion.",
      whoFor: [
        "Single-area issues such as elbow, ankle, or knee pain",
        "Shoulder, neck, or lower-back pain and mobility limits",
        "First visits with extensive history or long-lasting chronic issues",
      ],
      whoNotFor: [
        "Clients looking for a traditional oil massage or undressed table session",
        "Anyone who cannot wear loose stretchy clothing — no jeans, dresses, or skirts",
      ],
      steps: [
        {
          title: "Wear workout attire",
          body: "Please wear loose, comfortable stretchy clothing. No jeans, dresses, or skirts.",
        },
        {
          title: "Examination and treatment",
          body: "The therapist evaluates texture, tightness, and movement, then treats sensitive areas with precise pressure and specific client movements.",
        },
        {
          title: "Expect a managed treatment response",
          body: "The movement phase is often uncomfortable. Most painful conditions are resolved in 2–8 treatments, according to the studio.",
        },
      ],
      prices: [
        {
          label: "15-minute targeted treatment",
          durationMinutes: 15,
          price: 40,
          priceNote: "Ideal for single issues like golfer’s or tennis elbow, ankle pain, or knee pain.",
        },
        {
          label: "30-minute targeted treatment",
          durationMinutes: 30,
          price: 65,
          priceNote: "Ideal for shoulder, lower back, and neck pain, or a tune-up wellness visit.",
        },
        {
          label: "60-minute targeted treatment",
          durationMinutes: 60,
          price: 125,
          priceNote:
            "Best for a first-time visit with extensive history, pain, or long-lasting chronic issues.",
        },
      ],
      faqs: [
        {
          question: "How much does Rapid NFR cost in Rapid City?",
          answer:
            "Rapid NFR is $40 for 15 minutes, $65 for 30 minutes, and $125 for 60 minutes.",
        },
        {
          question: "Is Rapid NFR the same as a massage?",
          answer:
            "No. Rapid is not a massage. There is no undressing, oil, or lotion. Wear loose stretchy clothing, like workout attire.",
        },
        {
          question: "What does Rapid NFR feel like?",
          answer:
            "Every session combines examination and treatment. Sensitive areas are treated with precise pressure and specific movements, which is often uncomfortable during the movement phase.",
        },
        {
          question: "How many Rapid NFR treatments are needed?",
          answer:
            "The studio states that most painful conditions are resolved in 2–8 treatments.",
        },
        {
          question: "Who provides Rapid NFR at BodyPoint?",
          answer:
            "Amberley Hardwick, LMT, CD is certified in Rapid Neurofascial Reset and works with men and women using NFR. Call or text 605-702-6424 to book.",
        },
        {
          question: "What conditions does Rapid NFR commonly address?",
          answer:
            "Published examples include frozen shoulder, plantar fasciitis, golfer’s elbow, tennis elbow, shin splints, bunions, back pain, sciatica, knee pain, TMJ, carpal tunnel, headaches, and migraines.",
        },
      ],
      related: ["therapeutic-massage", "prenatal-massage", "postpartum-massage"],
      therapistSlugs: ["amberley-hardwick"],
      image: "/images/nfr-movement.webp",
      imageAlt:
        "Practitioner guiding a fully clothed client through a standing arm movement during a Rapid NFR session",
      bookingServiceId: "rapid-nfr",
      notes: [
        "Please wear loose comfortable stretchy clothing. No jeans. No dresses. No skirts. Think workout attire.",
      ],
    },
  ],
  doula: {
    slug: "doula-services",
    path: "/doula-services/",
    name: "Birth Doula Services",
    shortName: "Doula",
    h1: "Birth Doula Services in Rapid City, SD",
    title: "Birth Doula Services in Rapid City, SD | BodyPoint Clinical Massage",
    description:
      "Birth doula support in Rapid City, SD from Amberley Hardwick, LMT, CD. Free consult. Call or text 605-702-6424 for package pricing.",
    capsule:
      "Birth doula support in Rapid City, SD is offered by Amberley Hardwick, LMT, CD, a certified birth doula and licensed massage therapist. The Birth Doula Package includes prenatal visits, a 90-minute prenatal massage, birth-plan support, and in-person labor care. Package pricing is confirmed at a free consult. Call or text 605-702-6424.",
    summary:
      "Amberley Hardwick is a certified birth doula and licensed massage therapist. She provides calm, hands-on support through pregnancy, labor, and birth.",
    whoFor: [
      "Pregnant clients who want continuous support through labor and birth",
      "Families who want help writing a birth plan",
      "Clients who want massage integrated into pregnancy and labor support",
    ],
    whoNotFor: [
      "Anyone seeking emergency obstetric care",
      "Clients who only want a single massage visit without doula support",
    ],
    steps: [
      {
        title: "Start with a free consult",
        body: "Meet for an hour to talk about what you want and see if you are a good fit.",
      },
      {
        title: "Prenatal visits and planning",
        body: "The published package includes 2 prenatal visits, one 90-minute prenatal massage, and a birth plan written together with a PDF copy.",
      },
      {
        title: "On-call labor and birth support",
        body: "Amberley is on call 24/7 from 3 weeks before the due date and provides in-person support through labor and birth, with no extra fees or time limits.",
      },
    ],
    prices: [
      {
        label: "Free doula consult",
        durationMinutes: 60,
        price: 0,
        priceNote: "One-hour meeting to talk about what you want and see if you are a good fit.",
      },
      {
        label: "Birth Doula Package",
        price: null,
        priceNote:
          "Package pricing is not published online. Call or text 605-702-6424 for current package details.",
      },
    ],
    faqs: [
      {
        question: "Who provides doula services at BodyPoint?",
        answer:
          "Amberley Hardwick, LMT, CD is a certified birth doula and licensed massage therapist. She supports clients through pregnancy, labor, and birth.",
      },
      {
        question: "What is included in the Birth Doula Package?",
        answer:
          "The published package includes 2 prenatal visits, one 90-minute prenatal massage, a birth plan written together with a PDF copy, unlimited phone, text, and email support, 24/7 on-call support from 3 weeks before the due date, in-person labor and birth support with no extra fees or time limits, massage during labor, use of a TENS machine, a lending library, and 15% off massage through pregnancy and 6 weeks after birth.",
      },
      {
        question: "How much does the Birth Doula Package cost?",
        answer:
          "Package pricing is not published on the website. Call or text 605-702-6424, or start with a free one-hour consult.",
      },
      {
        question: "Is the first doula meeting free?",
        answer:
          "Yes. The studio invites clients to start with a free consult: a one-hour meeting to talk about what you want and see if you are a good fit.",
      },
      {
        question: "How do I book a doula consult?",
        answer:
          "Tap Book Now and choose Birth Doula Consult, or call or text 605-702-6424.",
      },
    ],
    related: ["prenatal-massage", "postpartum-massage", "therapeutic-massage"],
    therapistSlugs: ["amberley-hardwick"],
    bookingServiceId: "doula-consult",
    notes: [
      "Questions? Call or text 605-702-6424.",
    ],
  },
  team: [
    {
      slug: "amberley-hardwick",
      name: "Amberley Hardwick",
      credentials: "LMT, CD",
      jobTitle: "Owner-Operator, Licensed Massage Therapist, Certified Birth Doula",
      h1: "Amberley Hardwick, LMT, CD in Rapid City, SD",
      title: "Amberley Hardwick, LMT, CD | BodyPoint Clinical Massage",
      description:
        "Amberley Hardwick, LMT, CD is owner-operator of BodyPoint Clinical Massage in Rapid City, SD. Prenatal specialist and Rapid NFR provider.",
      capsule:
        "Amberley Hardwick, LMT, CD is the owner-operator of BodyPoint Clinical Massage in Rapid City, SD. She is a licensed massage therapist and certified birth doula, a prenatal massage specialist, and a Rapid Neurofascial Reset provider. She offers women’s-only massage and works with men and women using NFR. Call or text 605-702-6424.",
      bio: [
        "Amberley Hardwick is a Licensed Massage Therapist and Certified Birth Doula. Clinical massage is her specialty, with the goal of pain relief and improved mobility.",
        "She offers women’s-only massage for all ages and stages using a therapeutic approach. She is also a corrective pain specialist through her certification in Rapid Neurofascial Reset (NFR). She works with men and women using NFR, which targets pain and restriction to help clients get out of pain and move the way they should.",
        "Her focus is lasting change and relief rather than only feeling good in the moment. She is a prenatal massage specialist, and with her certification as a birth doula she also has training in massage during labor and birth.",
      ],
      specialties: [
        "Clinical massage",
        "Rapid Neurofascial Reset",
        "Prenatal massage",
        "Birth doula support",
        "Women’s-only massage",
      ],
      knowsAbout: [
        "Therapeutic Massage",
        "Prenatal Massage",
        "Postpartum Massage",
        "Rapid Neurofascial Reset",
        "Birth Doula Support",
      ],
      schemaType: "Person",
      imageInitials: "AH",
    },
    {
      slug: "margie-reginelli",
      name: "Margie Reginelli",
      credentials: "LMT",
      jobTitle: "Licensed Massage Therapist",
      h1: "Margie Reginelli, LMT in Rapid City, SD",
      title: "Margie Reginelli, LMT | BodyPoint Clinical Massage",
      description:
        "Margie Reginelli, LMT is a licensed massage therapist at BodyPoint Clinical Massage in Rapid City, SD, focusing on therapeutic massage, deep tissue, cupping, and acupressure.",
      capsule:
        "Margie Reginelli, LMT is a licensed massage therapist at BodyPoint Clinical Massage in Rapid City, SD. She has been dedicated to helping clients heal since January 2018 and focuses on therapeutic massage, deep tissue, cupping, and acupressure. Sessions are customized for injury recovery and stress relief. Call or text 605-702-6424.",
      bio: [
        "Margie is a licensed massage therapist who has been dedicated to helping clients heal since January 2018. She specializes in both injury recovery and mental well-being, and customizes every session using a wide variety of modalities.",
        "Her clinical expertise includes whiplash recovery, post-operative pain management, and restoring balance to injured shoulders and hips. To provide holistic relief for stress and depression, she also incorporates cupping, acupressure, and therapeutic touch.",
        "She focuses on therapeutic massage, deep tissue, cupping, and acupressure.",
      ],
      specialties: [
        "Therapeutic massage",
        "Deep tissue",
        "Cupping",
        "Acupressure",
        "Injury recovery",
      ],
      knowsAbout: [
        "Therapeutic Massage",
        "Deep Tissue Massage",
        "Cupping",
        "Acupressure",
        "Whiplash Recovery",
      ],
      schemaType: "Person",
      imageInitials: "MR",
    },
  ],
  reviews: {
    ratingValue: "4.9",
    reviewCount: 119,
    sourceLabel: "Google reviews",
    note: "Verified Google rating shown as a static summary. Individual customer quotes are not republished here.",
  },
  homepageFaqs: [
    {
      question: "How much does massage cost at BodyPoint in Rapid City?",
      answer:
        "Therapeutic, prenatal, and postpartum massage are $90 for 60 minutes and $135 for 90 minutes. Packages of six 60-minute sessions are $450, and packages of six 90-minute sessions are $675. Rapid NFR is $40 for 15 minutes, $65 for 30 minutes, and $125 for 60 minutes.",
    },
    {
      question: "What is Rapid NFR, and how is it different from massage?",
      answer:
        "Rapid Neurofascial Reset is a movement-based technique for pain and restricted mobility. It is not a massage: there is no undressing, oil, or lotion, and clients wear loose stretchy clothing.",
    },
    {
      question: "What is the cancellation policy?",
      answer:
        "Please provide 24-hour notice to cancel an appointment. Without 24-hour notice, 50% of the scheduled service is billed. No-shows are charged 100% of the scheduled service.",
    },
    {
      question: "Who are the therapists?",
      answer:
        "Amberley Hardwick, LMT, CD is the owner-operator, a licensed massage therapist and certified birth doula. Margie Reginelli, LMT is a licensed massage therapist focusing on therapeutic massage, deep tissue, cupping, and acupressure.",
    },
    {
      question: "Where is BodyPoint Clinical Massage located?",
      answer:
        "BodyPoint Clinical Massage is at 2525 W Main St, #211, Rapid City, SD 57702, in Clocktower Plaza. Call or text 605-702-6424.",
    },
    {
      question: "How do I book an appointment?",
      answer:
        "Tap Book Now to open the on-site scheduler in one step, or call or text 605-702-6424.",
    },
  ],
  policies: {
    cancellationHours: 24,
    cancellationSummary:
      "Please provide 24-hour notice if you need to cancel an appointment.",
    cancellationDetail: [
      "Your appointment is reserved especially for you. When an appointment is forgotten, changed, or cancelled without proper notice, the studio misses the opportunity to fill the slot.",
      "Please provide 24-hour notice if you need to cancel. You are always welcome to gift your appointment to a friend rather than cancel.",
      "If you are unable to give 24-hour notice, you will be billed 50% of the price of your scheduled service(s). This amount will be invoiced and due upon receipt.",
    ],
    noShow:
      "All no-shows will be charged 100% of the service(s) scheduled. This amount will be invoiced and due upon receipt.",
    lateArrival:
      "Depending upon booked appointments, late arrivals may result in shortened or modified services. Upon arrival, your therapist will advise if modifications are needed or if there is insufficient time to perform scheduled services. Despite remaining available time, you will be charged 100% of the scheduled service(s).",
    communication:
      "No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. All opt-in requests include text messaging originator opt-in data and consent; this information will not be shared with third parties.",
  },
  booking: {
    provider: "vagaro",
    providerLabel: "Vagaro",
    providerUrl: "https://www.vagaro.com/bodypointmassage",
    embedAllowed: false,
    embedNote:
      "Vagaro currently blocks this booking page from loading inside another website. Use the on-site mockup scheduler for this sales preview, or open Vagaro in a new tab to book on the live calendar.",
    modalTitle: "Book an appointment",
    demoDisclaimer:
      "This pre-sale mockup scheduler does not place a live appointment. To book on the studio calendar, call or text 605-702-6424 or continue on Vagaro.",
  },
  llmsNotes: [
    "Do not list a 75-minute massage price on the public menu; published massage durations are 60 and 90 minutes.",
    "Birth Doula Package pricing is not published online; direct visitors to call or text 605-702-6424.",
    "Amberley Hardwick offers women’s-only massage; Rapid NFR is offered for men and women.",
    "Google rating 4.9 from 119 reviews is a verified summary; do not invent customer quotes.",
  ],
};

export default clientConfig;

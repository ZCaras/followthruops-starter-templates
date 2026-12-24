import { clientConfig } from "./client.config";
import type { ClientConfig } from "./src/lib/types";

/**
 * Four homepage ideas on made-up studios, sharing the massage demo's services.
 * Copy the parts you need into a client's own config. Previews: /examples/<id>/.
 */
type Idea = Pick<ClientConfig, "look" | "brand" | "wordmark" | "ctaLabel" | "hero" | "approach" | "closing" | "menuTitle"> & {
  name: string;
  tagline: string;
  description: string;
  hours?: ClientConfig["business"]["hours"];
  timeZone?: string;
};

function build(id: string, { name, tagline, description, hours = [], timeZone, ...idea }: Idea): ClientConfig {
  const base = JSON.parse(
    JSON.stringify(clientConfig)
      .replaceAll("Atelier Massage Studio", name)
      .replaceAll("Tap Book Now", `Tap ${idea.ctaLabel}`),
  ) as ClientConfig;
  const home = `/examples/${id}/`;
  return {
    ...base,
    ...idea,
    previewLooks: false,
    offers: [],
    business: { ...base.business, name, legalName: name, tagline, description, hours, timeZone, imagePath: idea.hero.image },
    nav: [
      { label: "Massages", href: `${home}#services` },
      { label: "How it works", href: `${home}#approach` },
      { label: "Questions", href: `${home}#faq` },
      { label: "Visit", href: `${home}#visit` },
    ],
    services: base.services.map((service) => ({
      ...service,
      path: `${home}services/${service.slug}/`,
      image: undefined,
      imageAlt: undefined,
    })),
    booking: { ...base.booking, providerUrl: home },
    llmsNotes: [],
  };
}

const photo = (file: string) => `/images/draft/round3/${file}.webp`;

export const ideas: Record<string, ClientConfig> = {
  body: build("body", {
    look: "body",
    brand: {},
    name: "Backroom Massage",
    wordmark: { name: "Backroom", subtitle: "Massage" },
    tagline: "Massage that starts where it hurts",
    description: "Backroom Massage helps you pick a session by the spot that feels tight.",
    ctaLabel: "Book a session",
    menuTitle: "Or pick from the menu",
    hero: {
      h1: "Point to where it hurts",
      subhead: "Tap a dot. We suggest the session.",
      image: photo("body"),
      imageAlt: "Glossy red sculpture of a head, shoulders and back",
      imageWidth: 645,
      imageHeight: 960,
      photoColor: "#c1dbee",
      spots: [
        {
          area: "Between the shoulder blades",
          x: 49,
          y: 60,
          suggestion: "Deep tissue. Slow, firm work that stays on the spot that asks for it. 60 or 90 minutes.",
          bookingServiceId: "deep-tissue-massage",
        },
        {
          area: "Neck",
          x: 49,
          y: 30,
          suggestion: "Swedish. Longer, lighter strokes across the neck and shoulders. 60 or 90 minutes.",
          bookingServiceId: "swedish-massage",
        },
        {
          area: "Left shoulder",
          x: 24,
          y: 48,
          suggestion: "Sports. Tell us what you train or lift, and we work around it. 60 or 90 minutes.",
          bookingServiceId: "sports-massage",
        },
        {
          area: "Right shoulder",
          x: 75,
          y: 48,
          suggestion: "Sports. Tell us what you train or lift, and we work around it. 60 or 90 minutes.",
          bookingServiceId: "sports-massage",
        },
        {
          area: "Lower back",
          x: 49,
          y: 86,
          suggestion: "Deep tissue. Pick 90 minutes if you want time on the hips too.",
          bookingServiceId: "deep-tissue-massage",
        },
      ],
    },
    approach: {
      kicker: "How it works",
      title: "You point. We press.",
      body: [
        "Every visit starts with the same question: where? You show us the spot and tell us how much pressure feels good.",
        "Then we get to work, and check in as we go.",
      ],
      image: photo("body-detail"),
      imageAlt: "Close view of the red sculpture's shoulder",
      imageWidth: 1100,
      imageHeight: 1100,
    },
    closing: { title: "Still sore? Let's fix the calendar part.", body: "Choose a massage and a time that works for you." },
  }),
  escape: build("escape", {
    look: "escape",
    brand: {},
    name: "Elsewhere Massage",
    wordmark: { name: "Elsewhere", subtitle: "Massage" },
    tagline: "An hour away from everything",
    description: "Elsewhere Massage offers quiet table sessions for people who need an hour away.",
    ctaLabel: "Choose your hour",
    menuTitle: "Four ways to disappear",
    hero: {
      h1: "Be unreachable for an hour",
      subhead: "Massage, and nothing else.",
      image: photo("saltflat"),
      imageAlt: "A massage table alone on a mirror-still salt flat at sunrise",
      imageWidth: 1536,
      imageHeight: 1024,
      photoColor: "#62b4bf",
      focus: "62% 100%",
      focusPhone: "67% 100%",
    },
    approach: {
      kicker: "How it works",
      title: "Phone off. Door closed.",
      body: [
        "We talk for a few minutes about how you feel and how much pressure you like. After that, the room is quiet.",
        "Nobody needs anything from you until the session ends.",
      ],
      image: photo("saltflat-detail"),
      imageAlt: "The massage table and its reflection in still water",
      imageWidth: 1100,
      imageHeight: 825,
    },
    closing: { title: "They can wait an hour", body: "Pick a massage and the hour you want back." },
  }),
  shop: build("shop", {
    look: "shop",
    brand: {},
    name: "Corner Lamp Massage",
    wordmark: { name: "Corner Lamp", subtitle: "Massage" },
    tagline: "The neighborhood massage shop",
    description: "Corner Lamp Massage is a neighborhood massage shop that takes walk-ins and bookings.",
    ctaLabel: "Save me a table",
    menuTitle: "On the menu",
    // Sample hours for a made-up shop. A client site shows only their published hours.
    hours: [
      {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "20:00",
        label: "Open Monday to Saturday, 10 AM to 8 PM",
      },
    ],
    timeZone: "America/Chicago",
    hero: {
      h1: "Corner Lamp Massage",
      subhead: "Walk in, or book ahead",
      image: photo("window"),
      imageAlt: "A small teal massage shop glowing on a wet street in the evening",
      imageWidth: 1536,
      imageHeight: 1024,
      photoColor: "#072733",
      focus: "50% 50%",
      focusPhone: "55% 50%",
    },
    approach: {
      kicker: "How it works",
      title: "Come in out of the rain",
      body: [
        "Hang up your coat and tell us what feels tight. We suggest a massage and you choose the pressure.",
        "No table free? Book the next one and get a coffee.",
      ],
      image: photo("window-detail"),
      imageAlt: "A warm room with a lamp, a robe on a hook and a massage table",
      imageWidth: 1100,
      imageHeight: 825,
    },
    closing: { title: "We'll leave the lamp on", body: "Choose a massage and a time that works for you." },
  }),
  "knot-room": build("knot-room", {
    look: "color",
    brand: { color: "#4b2340", pop: "#f2cd78" },
    name: "Half Hitch Massage",
    wordmark: { name: "Half Hitch", subtitle: "Massage" },
    tagline: "Massage for stubborn knots",
    description: "Half Hitch Massage offers table sessions planned around the spot that will not let go.",
    ctaLabel: "Book now",
    menuTitle: "Pick your pressure",
    hero: {
      h1: "Bring us the knot",
      subhead: "Tell us where it sits. We take it from there.",
      image: photo("knot-room"),
      imageAlt: "A giant plum rope knot on a massage table under a beam of gold light",
      imageWidth: 1024,
      imageHeight: 1536,
      focus: "50% 62%",
      focusPhone: "50% 76%",
    },
    approach: {
      kicker: "How it works",
      title: "Slow hands, one strand at a time",
      body: [
        "We start by finding the tight spot together and agreeing how firm the work should feel.",
        "Then we take our time. Say the word and we ease off or go deeper.",
      ],
      image: photo("knot-room-detail"),
      imageAlt: "Close view of a thick plum rope knot with gold thread",
      imageWidth: 1100,
      imageHeight: 825,
    },
    closing: { title: "Ready to untie it?", body: "Choose a massage and a time that works for you." },
  }),
};

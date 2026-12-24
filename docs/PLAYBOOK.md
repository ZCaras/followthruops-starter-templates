# Client website playbook

How a massage studio or med spa site gets made here, from first call to launch. The build rules live in [`AGENTS.md`](../AGENTS.md). This file is the order of work.

**Shared by every client:** page order, phone rules, booking path, proof rules, launch checks.
**Never shared:** color, photos, words, reviews, prices, name, booking link.

## 1. Pick the right tool

| Job | Build it in | Why |
|---|---|---|
| Sales mockup | This starter | Fastest route to a link the owner can tap on a phone. |
| New site, or a full replacement we will maintain | This starter, in the client's own repo | Fastest pages, and every check here runs automatically. |
| Existing site the client or their staff edits | Their own tool (Wix, WordPress, Shopify, Squarespace) | They keep control, and small changes ship without a move. |
| Landing page for ads | The system that holds the leads, usually GoHighLevel | The form, the texts and the tracking stay in one place. |
| Booking | The client's booking system, opened from our Book buttons | Real openings only. Never rebuild a calendar. |

Move an existing site to the starter only when the tool blocks something the client needs, and the client agrees to give up editing it themselves.

## 2. Sales mockup

1. Make a new private repo from this template. Never put a client in the template itself, because it is public.
2. Fill in the [brand sheet](./BRAND-SHEET.md) from the studio's live site. Leave unknowns blank.
3. Set `brand.color` to their logo color, and `look` to `color`.
4. Set `booking.provider` and `booking.providerUrl` to the booking link they already publish. Book then works and no preview notice shows.
5. Replace the sample `offers` entry with their real offer, or delete it. A live offer needs `formAction` and `legal.privacyHref`.
6. Delete `src/pages/examples` and `ideas.example.config.ts`. Run `npm run build` and `npm run qa`. Need photos? See [PHOTOS.md](./PHOTOS.md). Notes about sample photos are fine in a mockup.
7. Open `/looks/` to see every look side by side. Keep the one that suits their photos and menu.
8. Take before and after screenshots at 390 and 1280 px. Zac sees them first.

## 3. Pick the look

One word in the config changes the look. Content does not move.

| `look` | Use it when |
|---|---|
| `color` | Default for mockups. Their logo color fills the page, exactly as it is, so it reads as theirs even with average photos. |
| `oura` | A quiet, premium studio with one excellent wide photo. |
| `desk` | A long menu, or a med spa where finding the right treatment is the hard part. |
| `photo` | Several strong photos of their own rooms and people. |

### When the page needs one big idea

These are built around a single hero photo, so they need the right picture first. Zac picked all four on 2026-12-24. See them on made-up studios:

| Idea | Preview | Use it when | It needs |
|---|---|---|---|
| The body, `look: "body"` | `/examples/body/` | People arrive with a sore spot, not a service name. Tapping a dot suggests a session and books it. | A figure on a plain color, and `hero.spots` |
| The escape, `look: "escape"` | `/examples/escape/` | The studio sells quiet and time away. | One wide photo with empty sky at the top |
| The shop, `look: "shop"` | `/examples/shop/` | A storefront people already walk past. Shows "Open today until 8 PM" from their real hours. | An evening photo of the lit window. `hero.h1` is the studio name |
| The knot room, `look: "color"` | `/examples/knot-room/` | The studio fixes stubborn pain and has a strong logo color. | A tall photo in the logo color |

- Copy the settings from `ideas.example.config.ts`. `hero.photoColor` is the color along the photo's top edge, so the header blends in. `hero.focus` and `hero.focusPhone` pick what stays in view.
- The client's logo color still works in all of them.
- Get the studio to check every `hero.spots` suggestion before launch. Name a session, never a diagnosis or a cure.
- Make a new picture for each client. Never use the same idea for two studios in one town.

If two clients in the same town would end up on the same look and a similar color, change the look on the second one.

Why `color` and not `oura`: we built the same studio page in all four looks at 390 and 1280 px. Oura needs a great photo and then darkens most of it, and every studio comes out in the same cream and black. `color` keeps the photo bright and changes with each logo. Zac chose `color` as the default. No studio owner has seen them side by side yet, so track which mockups get a yes.

For a med spa, start from `medspa.example.config.ts` and use `/services/<slug>/` paths. Risk and exam blocks show on each treatment page.

## 4. Page recipes

Every page has one job and one main button.

| Page | Job | Order |
|---|---|---|
| Home | Get to booking | Promise and Book, services, approach, reviews, team, hours and map, questions, Book |
| Service | Answer one search | Name, one line and Book, short answer, length and price, who it is for, steps, questions, Book |
| Ad landing page (`offers`) | Get one lead | The ad's promise, what you get and the form, what happens next, questions. No menu. |
| Book | Start a booking | Services that open the booking system |
| Contact | Find or call | Tap-to-call phone, address, hours |

Sections with no real content stay hidden.

## 5. Move a page into the client's tool

Run `npx playwright install chromium` once. Then `BOOKING_URL=https://... npm run handoff -- offer/first-visit` writes two files:

- `paste.html`: one block for tools that take custom code. Its styles only apply inside the block.
- `build-sheet.md`: exact words, images, links, colors and fonts for rebuilding by hand.

| Tool | Use | Know first |
|---|---|---|
| GoHighLevel | Paste block, with GHL's own form in place of the red box | Merge tags do not work inside Custom Code. |
| WordPress | Rebuild in the client's editor. Paste only for a one-off page | Styles are removed unless the login has the `unfiltered_html` permission. |
| Shopify | Paste into a custom section | A Liquid setting holds 50 KB. A section file holds 256 KB. |
| Squarespace | Paste into a code block | 400 KB limit. |
| Webflow | Rebuild, or paste a small page | 50,000 characters per embed, on a paid plan. |
| Wix | Rebuild by hand from the build sheet | HTML embeds sit in a separate frame, so do not paste whole pages. |

Images in the block load from the preview site. Upload them to the client's tool and swap the links before launch.

## 6. Checks

- Automatic: `npm run qa`, then `npm run qa -- --launch` before going live. It covers text contrast, one headline per page, search data, leftover demo content, sitemap, tap-to-call and the demo scheduler.
- By eye and by hand: [launch checklist](./LAUNCH-CHECKLIST.md). For pages in a client's own tool, this is the whole check.

## 7. Approval

Zac approves the preview, then the client approves it, then Zac says yes to launch. Nothing merges or goes live before that.

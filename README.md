# FollowThruOps Massage & Med Spa Starter Template

Config-driven Astro + Tailwind static site for future massage studio and med spa clients. The active massage demo uses a neutral studio identity. The med spa demo lives at `/examples/medspa/`.

BodyPoint’s own website is a separate project and is not this template.

Start with the [playbook](./docs/PLAYBOOK.md), [brand sheet](./docs/BRAND-SHEET.md) and [launch checklist](./docs/LAUNCH-CHECKLIST.md).

## Looks

The same page comes in four looks: `color`, `oura`, `desk` and `photo`. Compare them at `/looks/<id>/` and `/looks/medspa-<id>/`, then set `look` in the config. Set `brand.color` to the client's logo color and the palette follows.

## Move a page into a client's own tool

```bash
npm run build
BOOKING_URL=https://... npm run handoff -- offer/first-visit
```

This writes a paste block and a build sheet to `handoff/`.

## Spin up a new client site

1. Copy this repo.
2. Replace [`client.config.ts`](./client.config.ts) with the new client's verified facts: NAP, hours, services, prices, team, FAQs, booking vendor, and brand tokens.
3. Set `vertical` to `"massage"` or `"medspa"`.
4. For a med spa, start from [`medspa.example.config.ts`](./medspa.example.config.ts) and replace the demo identity with verified client facts. Never invent NPIs, license numbers, prices, or reviews.
5. Point [`src/lib/config.ts`](./src/lib/config.ts) at the active export if you keep more than one preset in the repo.
6. Replace images in `public/images/` and update `hero` plus service image paths.
7. Run the site:

```bash
npm install
npm run dev
npm run build
npm run preview
```

Schema (`@graph` JSON-LD), `robots.txt`, `sitemap.xml`, and `/llms.txt` are generated from the active config.

## Vertical presets

| Preset | Design | Pricing | Schema |
|---|---|---|---|
| `massage` (active) | Any look. The demo ships on `color` | Duration menu; prices only when published | `LocalBusiness` + `DaySpa` + `Service` + `FAQPage` |
| `medspa` (example) | Any look. The demo ships on `color` | Prices only when published | `LocalBusiness` + `MedicalBusiness` + `Service` + `FAQPage` |

Reusable med spa components:

- `MedicalReviewBadge.astro` — shown only when verified director details exist
- `GoodFaithExam.astro`
- `RisksCallout.astro`
- `BeforeAfterDisclaimer.astro`
- `MedspaPricingTable.astro`

Preview the med spa demo at `/examples/medspa/`, and four homepage ideas at `/examples/body/`, `/examples/escape/`, `/examples/shop/` and `/examples/knot-room/` (all noindex, excluded from the sitemap).

## Demo rules

- Neutral demo identities only. Do not present this template as a live clinic.
- No invented reviews, quotes, prices, credentials, hours, or NAP details.
- Empty proof, review, bio, membership, location, hours, price, and policy slots stay hidden on visitor-facing pages. Keep unpublished values in config; do not show setup instructions to visitors.
- Every booking CTA opens the on-site booking modal in one tap.
- Membership appears only when the client has one.

## Required massage routes

- `/`
- `/services/`
- `/services/deep-tissue-massage/`
- `/services/swedish-massage/`
- `/services/prenatal-massage/`
- `/services/sports-massage/`
- `/pricing/`
- `/team/`
- `/book/`

Canonical URLs use trailing slashes.

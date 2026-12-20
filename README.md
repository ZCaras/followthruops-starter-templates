# FollowThruOps Massage & Med Spa Starter Template

Config-driven Astro + Tailwind static site for future massage studio and med spa clients. The active massage demo uses a neutral studio identity. The med spa demo lives at `/examples/medspa/`.

BodyPoint’s own website is a separate project and is not this template.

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
| `massage` (active) | Shared Oura canvas: cream ground, Instrument Serif headlines, Inter body, dark pill Book buttons | Duration menu; prices only when published | `LocalBusiness` + `DaySpa` + `Service` + `FAQPage` |
| `medspa` (example) | Same shared Oura canvas, type, buttons, and components as the massage demo | Prices only when published | `LocalBusiness` + `MedicalBusiness` + `Service` + `FAQPage` |

Reusable med spa components:

- `MedicalReviewBadge.astro` — shown only when verified director details exist
- `GoodFaithExam.astro`
- `RisksCallout.astro`
- `BeforeAfterDisclaimer.astro`
- `MedspaPricingTable.astro`

Preview the med spa demo at `/examples/medspa/` (noindex, excluded from the sitemap).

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

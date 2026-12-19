# FollowThruOps Massage & Med Spa Starter Template (v1)

Config-driven Astro + Tailwind static site for massage studios and med spas. The active demo is a Fast Pre-Sale Clickable Mockup for **BodyPoint Clinical Massage** in Rapid City, SD.

## Spin up a new client site

1. Copy this repo.
2. Replace [`client.config.ts`](./client.config.ts) with the new client's verified facts: NAP, hours, services, prices, team, FAQs, booking vendor, and brand tokens.
3. Set `vertical` to `"massage"` or `"medspa"`.
4. For a med spa, start from [`medspa.example.config.ts`](./medspa.example.config.ts) and replace every placeholder. Never invent NPIs, license numbers, prices, or reviews.
5. Point [`src/lib/config.ts`](./src/lib/config.ts) at the active export if you keep more than one preset in the repo.
6. Replace images in `public/images/` and update `hero` plus service image paths.
7. Run the site:

```bash
npm install
npm run dev
npm run build
npm run preview
```

Schema (`@graph` JSON-LD), `robots.txt`, `sitemap.xml`, and `/llms.txt` are generated from `client.config.ts`.

## Vertical presets

| Preset | Design | Pricing | Schema |
|---|---|---|---|
| `massage` (active) | Calm-luxury linen, eucalyptus accent, serif headlines | Duration tables, 6-pack rows when published | `HealthAndBeautyBusiness` + `DaySpa` + `Service` + LMT `Person` + `FAQPage` + `BreadcrumbList` |
| `medspa` (example) | Warm-clinical navy accent | Per-unit / flat-rate tables | `MedicalBusiness` + `MedicalClinic` + `Physician` with NPI + `MedicalProcedure` + `MedicalWebPage` |

Reusable med spa components:

- `MedicalReviewBadge.astro` — `reviewedBy` + `lastReviewed`
- `GoodFaithExam.astro`
- `RisksCallout.astro`
- `BeforeAfterDisclaimer.astro`
- `MedspaPricingTable.astro`

Preview those components at `/examples/medspa/` (noindex, excluded from the sitemap).

## BodyPoint demo rules

- Only verified facts from the Dec 19, 2026 audit are published.
- No invented reviews, quotes, 75-minute menu prices, or unpublished discounts.
- Every **Book Now** CTA opens the on-site booking modal in one tap. Service cards preselect the service.
- The mockup scheduler is labeled as a sales preview. Live booking remains call/text `605-702-6424` or Vagaro.

## Required routes

- `/`
- `/services/therapeutic-massage/`
- `/services/prenatal-massage/`
- `/services/postpartum-massage/`
- `/services/rapid-nfr/`
- `/doula-services/`
- `/pricing/`
- `/team/`
- `/team/amberley-hardwick/`
- `/team/margie-reginelli/`

Canonical URLs use trailing slashes.

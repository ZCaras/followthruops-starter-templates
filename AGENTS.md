# AGENTS.md

Canonical rules for Codex, Cursor, Claude Code, and Website Ops on this repo and on every client repo cloned from it. `CLAUDE.md` points here. Follow this file when instructions conflict with older README copy.

Playbooks used to write these rules: FollowThruOps 2026 massage/med spa build standard, Website Ops technical SEO/AEO/schema spec, and Refero Styles notes. Where those playbooks overlap, follow the stricter rule.

Order of work, tool choice, brand sheet and launch checklist: [`docs/PLAYBOOK.md`](./docs/PLAYBOOK.md).

## 1. Repo and project separation

- This repository is the reusable starter template. Keep demo identities neutral (`Atelier Massage Studio`, `Lumen Aesthetics`).
- Never mix a real client's branding, NAP, photos, reviews, prices, credentials, or booking vendor into this repo.
- Each prospect or client site gets its own repo cloned from this template.
- BodyPoint Massage is a separate project. Do not copy BodyPoint branding, phone `605-702-6424`, or other retired demo copy into this template.
- Never use massage studio proof, ratings, review counts, or results on med spa pages. Never use med spa clinical claims on massage pages.
- Empty proof, review, team, location, hours, price, and policy slots stay hidden on visitor-facing pages. Do not show setup instructions to visitors.

## 2. Design system

One structure, several looks. `look` in `client.config.ts` picks the composition, type and default colors: `color`, `oura`, `desk` or `photo`, plus `body`, `escape` and `shop`, which each need their own kind of hero photo (`src/lib/looks.ts`, `src/styles/looks.css`). `brand.color` takes the client's logo color and builds the whole palette from it (`src/lib/palette.ts`). The playbook says when to use each look.

- Looks never change content, section order or the conversion rules in section 3.
- Add or change a look in `looks.ts` and `looks.css` only. Do not style a look inside a component.
- Use color roles (`--ground`, `--ink`, `--field`, `--pop`...), never raw hex, outside `looks.ts`.
- `/looks/<id>/` shows the same page in every look that works with any photo while `previewLooks` is on. Turn it off before launch.
- Default: `color`. Zac chose it for sales mockups on 2026-12-23.

Mobile-first in every look. Reject generic AI-looking layouts: purple gradients, glassmorphism, stock spa cliches (stones, orchids, bamboo, towel stacks as the hero), script body/button fonts, auto-rotating hero carousels, and vague CTAs such as "Click Here" or "Learn More".

### Oura color tokens (`src/lib/looks.ts`)

| Token | Value | Role |
|---|---|---|
| `--cream` / `--ground` | `#f7f1e8` | Page canvas |
| `--bone` / `--card` | `#fefaef` | Cards, dialogs, light buttons |
| `--onyx` / `--ink` / `--accent` | `#222428` | Headlines, primary pill buttons |
| `--char` / `--body` | `#4a4741` | Body text |
| `--slate` | `#838280` | Secondary text |
| `--dusk` | `#d3d1ce` | Hairline separators |
| `--line` / `--border` | `#e3dcd0` | Borders |
| `--sage` | `#5b6550` | Accent labels, focus rings, icons |
| `--white` / `--on-accent` | `#ffffff` | Text on onyx buttons |
| `--chip` / `--band` | `#efe6d8` | Chips and section bands |
| `--accent-hover` | `#3a3c40` | Primary button hover |

`brand` is optional in both configs. Usually set only `color`, and `pop` for a second logo color. Any single token can be overridden: `ground`, `card`, `border`, `ink`, `body`, `accent`, `accentHover`, `onAccent`, `chip`, `band`, `field`, `onField`, `pop`, `onPop`, `displayFont`, `bodyFont`.

### Typography (Oura)

- Display: self-hosted **Instrument Serif** (SIL OFL 1.1), weight 400, italic for the second H1 line.
- Body/UI: self-hosted **Inter** (SIL OFL 1.1), variable 100–900.
- Files: `public/fonts/instrument-serif-latin-400-normal.woff2`, `public/fonts/instrument-serif-latin-400-italic.woff2`, `public/fonts/inter-latin-variable-normal.woff2`.
- Never use commercial Editorial New or Akkurat / AkkuratLL.
- Two families maximum. Body 16px+, line-height about 1.5. Uppercase Inter labels at 12–13px with ~0.05em tracking.
- Other looks self-host Familjen Grotesk, Albert Sans, Young Serif and Hanken Grotesk (all SIL OFL 1.1).
- List above-the-fold WOFF2 files in the look's `fonts`. `BaseLayout.astro` preloads them. Use `font-display: swap`.

### Spacing, shape, layout rhythm (Oura)

- `--inset`: `8px` mobile, `16px` from 900px. Hero photo sits in a rounded frame inset from the page edge.
- `--radius`: `8px` cards/images. `--radius-btn`: `9999px` pills. Inputs: `12px`.
- `--gutter`: `20px` mobile, `48px` from 900px. Desktop wrap max `1280px` with `64px` side padding.
- `--header-h`: `64px` mobile, `80px` desktop. `--sticky-h`: `76px`.
- Section padding-top: `72px` mobile, `112px` desktop. Hairline borders, no heavy shadows.
- Header stays on the cream canvas above the photo. Hero text is white over a darkened photo.
- Buttons: min-height `48px` (`44px` for `.btn-sm`). Tap targets at least 44×44 CSS px.
- Contrast: 4.5:1 body text, 3:1 large text and UI.

## 3. Mobile hero and conversion UX

On a 390px first screen, the hero contains only:

1. One H1 (outcome, or service + place). Optional italic second line.
2. A short 1–2 line subhead.
3. One unobstructed primary CTA (`ctaLabel`, usually `Book Now` or `Book a consult`).

Also required:

- No Book button in the mobile header. Header shows Menu only. Desktop header may keep the Book button (`.header-book` is `display: none` below 900px in the approved Oura CSS).
- Sticky bottom mobile CTA (`src/components/StickyBar.astro`). Hide it while the booking dialog is open (`body.booking-open`). Add page padding so the bar never covers footer NAP or form buttons. Respect `safe-area-inset-bottom`.
- No first-visit hero popups, lead-capture modals, location pickers, or stacked promo overlays.
- Never place a 50–80 word AEO direct-answer capsule above the fold. Put `homepageCapsule` below the fold, immediately above the FAQ (`#faq`). Service/treatment pages keep a 50–80 word `capsule` in crawlable HTML; keep the first screen to H1, short context, and the Book CTA, and place the long capsule below that first screen when it would crowd the hero.
- Transparent pricing and durations when the client publishes them. Render prices in HTML tables (`PricingTable.astro`, `MedspaPricingTable.astro`), never as images. If the client does not publish prices, omit prices. Never invent prices, durations, or "from" ranges.
- Booking opens on-site in one tap: embed or modal (`src/components/BookingModal.astro`, `src/scripts/booking.ts`). No interstitial "Book Online" page. No preview/demo disclaimer text on prospect or client sites. The starter demo may keep `booking.demoDisclaimer` only while `booking.provider` is `"demo"`.
- With any provider except `"demo"`, `BookingModal.astro` shows a short service picker that opens `booking.providerUrl`, or the service's own `bookingUrl`. The build stops if `providerUrl` is not a real https link.
- Ad landing pages come from `offers` (`/offer/<slug>/`): no menu, one form, noindex. The build stops if a client offer has no `formAction`.
- Prefer the vendor overlay (Boulevard, Mangomint) or an inline embed. Deep-link the service when the vendor supports `data-service`.
- Proof chips, ratings, and Medical Director lines appear only with verified client data, and never in the mobile hero if they crowd H1 + subhead + CTA.
- Hero/LCP image is an `<img>` in the initial HTML, `fetchpriority="high"`, not lazy-loaded. Preload it from `BaseLayout` when `preloadHero` is true.

## 4. `client.config.ts` and cloning checklist

Active config is selected in `src/lib/config.ts` (`export const config = clientConfig`). Types live in `src/lib/types.ts`.

### Exact `ClientConfig` fields

- `look`, optional `previewLooks`, `offers[]`, `legal` (`privacyHref`, `termsHref`)
- `vertical`: `"massage"` | `"medspa"`
- `siteUrl`, `locale`
- `wordmark.name`, `wordmark.subtitle`
- `ctaLabel`
- `business`: `name`, `legalName`, `tagline`, `description`, `phoneDisplay`, `phoneTel`, `email`, `address` (`streetAddress`, `addressLocality`, `addressRegion`, `postalCode`, `addressCountry`, optional `landmark`), optional `geo` (`latitude`, `longitude`), `hours[]` (`days`, `opens`, `closes`, `label`), `hoursNote`, `priceRange`, `areaServed[]`, `sameAs[]`, `logoPath`, `imagePath`
- `brand`: tokens listed in section 2
- `nav[]`: `label`, `href`
- `hero`: `h1`, optional `h1Italic`, `subhead`, `image`, `imageAlt`, `imageWidth`, `imageHeight`, optional `imageTall` (2:3, for phones and the `color` look)
- `proofChips[]`
- optional `approach`, `membership`, `homepageCapsule`, `consultationSteps`, `doula`, `medicalDirector`
- `services[]`: `slug`, `path`, `name`, `shortName`, optional `navLabel`/`category`, `h1`, `title`, `description`, `capsule`, `summary`, `whoFor[]`, `whoNotFor[]`, `steps[]`, `prices[]` (`label`, optional `durationMinutes`, `price` as `number | null`, optional notes/packages), `faqs[]`, `related[]`, `therapistSlugs[]`, optional `image`/`imageAlt`, `bookingServiceId`, optional `notes`, optional `medspa` (`risks`, `contraindications`, `goodFaithExam`, `citations`, `lastReviewed`, `reviewedBySlug`)
- `team[]`, `reviews`, `homepageFaqs[]`
- `policies`: `cancellationHours`, `cancellationSummary`, `cancellationDetail[]`, `noShow`, `lateArrival`, `communication`
- `booking`: `provider` (`demo` | `vagaro` | `boulevard` | `mangomint` | `highlevel` | `jane`), `providerLabel`, `providerUrl`, `embedAllowed`, `embedNote`, `modalTitle`, `demoDisclaimer`
- `llmsNotes[]`

Massage demo config: `client.config.ts`. Med spa demo config: `medspa.example.config.ts` (preview at `/examples/medspa/`, `noindex`, excluded from the sitemap). Four homepage ideas on made-up studios: `ideas.example.config.ts` (previews at `/examples/body/`, `/examples/escape/`, `/examples/shop/`, `/examples/knot-room/`).

### Spin up a new client or prospect mockup

1. Clone this template into a new repo. Leave this template repo unchanged.
2. Set `vertical` and replace `client.config.ts` with that client's verified facts only.
3. For a med spa, start from `medspa.example.config.ts`, pick a look, and replace the demo identity. Never invent NPIs, license numbers, prices, or reviews.
4. Point `src/lib/config.ts` at the active export.
5. Give every service a dedicated page. Massage template routes: `/services/<slug>/` via `src/pages/services/[slug].astro`. Med spa demo routes: `/examples/medspa/treatments/<slug>/`. On a real med spa clone, use dedicated `/treatments/<slug>/` pages (schema spec) or keep `/services/<slug>/` if that is the client's live IA; do not leave services only as homepage cards.
6. Add `/team/<slug>/` pages when real practitioners are published. Med spa: name the Medical Director only with verified credentials.
7. Use real NAP, hours, team, and reviews only. Footer NAP must match Google Business Profile character-for-character. Leave unpublished fields empty so the UI hides them.
8. Replace images in `public/images/` and update `hero` plus service image paths. Use real photos of the space or providers.
9. Set `booking.provider` and `booking.providerUrl` to the real vendor. That removes the preview scheduler and its notice. Keep one-tap on-site booking.
10. For a revamp, add a 301 redirect map from every old URL to the new canonical trailing-slash URL. This template currently has no `vercel.json` redirect file; add one in the client repo when URLs change.
11. Keep canonical URLs on trailing slashes (`astro.config.mjs` `trailingSlash: "always"`).
12. Run `npm run build` and `npm run qa`. Capture screenshots (section 6). Open a PR. Do not merge, deploy, change DNS, or edit analytics without Zac's explicit yes.

Required massage routes in this template: `/`, `/services/`, `/services/deep-tissue-massage/`, `/services/swedish-massage/`, `/services/prenatal-massage/`, `/services/sports-massage/`, `/pricing/`, `/team/`, `/book/`, plus `/contact/`, `/policies/`, `/privacy/`, `/robots.txt`, `/sitemap.xml`, `/llms.txt`.

## 5. Technical SEO, AEO, and JSON-LD

Generated from config by `src/lib/schema.ts`, `src/pages/robots.txt.ts`, `src/pages/sitemap.xml.ts`, and `src/pages/llms.txt.ts`.

- One `<script type="application/ld+json">` `@graph` per page with stable `@id`s (`/#organization`, `/#website`, service `#service`, person `#person` or `#physician`).
- Massage default types: `LocalBusiness` + `HealthAndBeautyBusiness` + `DaySpa`, plus `Service` and `FAQPage`.
- Med spa default types: `LocalBusiness` + `MedicalBusiness` + `MedicalClinic` + `HealthAndBeautyBusiness`, plus `Service`. Clinical pages may add `MedicalProcedure` and `MedicalWebPage` when verified director data exists.
- Never emit the invalid `MassageTherapist` type.
- Never emit self-serving `AggregateRating` on the business node. Show real reviews in HTML only.
- `FAQPage` must match visible Q&A verbatim.
- Service `capsule` strings stay 50–80 words (`scripts/qa.mjs` checks the deep tissue page).
- Exactly one `<h1>` per page. Self-referencing canonical with trailing slash.
- `robots.txt` must allow `Googlebot`, `Bingbot`, `OAI-SearchBot`, `GPTBot`, `PerplexityBot`, `ClaudeBot`, and `Applebot`.
- Sitemap includes only canonical 200 URLs. Exclude `/examples/`, `/store`, `/cart`, and other template leftovers.
- `/llms.txt` is generated hygiene from verified config. It does not replace HTML or schema.
- LCP hero image belongs in the initial HTML, not lazy-loaded.
- Med spa clinical pages: Medical Director badge, risks/contraindications, Good Faith Exam disclosure, and citations only when the client supplies verified data. Keep ad pixels off intake and medical-history forms. No fabricated reviews. No claims that compounded drugs are FDA-approved.

## 6. Verification, QA, and ship gates

Always run:

```bash
npm run build
npm run qa
```

`npm run qa` starts `astro preview` on `127.0.0.1:4321` and checks routes, a single H1, canonical tags, JSON-LD, banned schema types, robots bots, sitemap exclusions, LCP handling, text contrast in every look, and the 50–80 word service capsule. On a client repo it reads routes from the sitemap and fails on leftover demo content. Add `-- --launch` before going live.

For any visual, copy, layout, or booking change:

1. Capture before and after screenshots at **1280px** and **390px**: first screen, full page, and booking modal.
2. Visually compare against the live site (or the current `main` preview for this template) and fix regressions.
3. Confirm mobile header has no Book button, sticky CTA works, booking opens in one tap, and the capsule is below the fold.
4. Optional local capture helper: `scripts/capture.mjs` (Playwright). It is not an npm script.

Workflow:

- Branch off the default branch. Open a pull request. Never push straight to `main`.
- Never merge, deploy, change DNS, or edit analytics/tags without Zac's explicit yes.
- Do not commit secrets. Do not invent client facts to make QA pass.

Node engine: `>=22.23.4`. Useful scripts: `npm run dev`, `npm run build`, `npm run preview`, `npm run qa`.

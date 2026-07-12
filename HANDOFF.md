# Handoff — Sanika Surose Portfolio

**Domain:** sanikasurose.me
**Tagline:** "Precision, with a pulse."
**Prepared for:** Fable 5 (implementation partner)

This file is the entry point. Start here, then go to the three docs below for anything specific.

## Read in this order

1. [`docs/handoff/01-brand-design-system.md`](docs/handoff/01-brand-design-system.md) — colors, type, logo, motion principles
2. [`docs/handoff/02-content-copy.md`](docs/handoff/02-content-copy.md) — every word of locked copy, per page
3. [`docs/handoff/03-site-structure-technical-spec.md`](docs/handoff/03-site-structure-technical-spec.md) — sitemap, nav behavior, component/data-moment specs

## Standing rule

No fabrication, anywhere. Every metric in Doc 2 is either source-cited or explicitly labeled self-reported. Don't invent copy, stats, or screenshots not in these docs — if something's missing, treat it as an open question, not a gap to fill in.

## Locked vs. delegated

**Locked (do not deviate without flagging in the PR description):** color system, typography pairing, logo usage, motion principles, all copy, full sitemap, nav/breakpoint behavior, per-project data-moment specs, analytics choice (Vercel Analytics).

**Delegated to you, within the constraints in Doc 1:**
- Exact type scale (sizes/weights/line-height/letter-spacing)
- All-projects gallery card graphics for the 21 repo cards — must stay within the locked color/type system; no fabricated screenshots or implied functionality that doesn't exist (see Doc 3, Section 5)
- Framework/build tooling choice — not prescribed; use your judgment

## Resolved items (confirmed by Sanika)

- [x] Gallery card-graphics treatment (Doc 3, Section 5) — delegated to implementer to design and implement, within the locked brand constraints.
- [x] Contact section link count — homepage shows **3** links (LinkedIn / GitHub / mailto). Every other page shows **4**: the same 3 plus a link back to the homepage.
- [x] Leadership page meta descriptions (Doc 3, Section 2) — filled in from the locked Doc 2 §7 intro copy.

## Assets

| Asset | Location | Status |
|---|---|---|
| Logo (large rose-curve + small crest SVGs) | `assets/logo/` | Delivered |
| Surose OS screen recording (`.mp4` + `.webm`) | `assets/surose-os/` | Delivered |
| Committr dashboard screenshot | `assets/committr/` | Delivered — must be labeled as an example of the analysis Committr runs on a repo (uses neurosnake-rl as the sample repo), not live user data |
| DeltaHacks photos | `assets/deltahacks/` | Delivered |
| Design League logo + banner | `assets/mdl/` | Delivered |
| MASS (CAN-SBX) logo | `assets/mass/` | Delivered — logo only; event photos still pending |
| Aerial Robotics / Drone Club logo | `assets/drone-club/` | Delivered — logo only; event photos still pending |

## Infra

- **Hosting:** Vercel
- **Analytics:** Vercel Analytics (cookie-free, no consent banner needed)
- **Pages:** 11 total — homepage, `/projects` gallery, 5 project deep-dives, 4 leadership pages (full sitemap in Doc 3, Section 4)

## Process

Sanika is sole human reviewer on every PR. Squash merges only. If you deviate from anything marked "locked" above, say so explicitly in the PR description — don't silently reinterpret.
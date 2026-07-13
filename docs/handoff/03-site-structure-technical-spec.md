# Handoff Document 3 — Site Structure & Technical Spec

**Project:** Sanika Surose — Personal Portfolio Website
**Domain:** `sanikasurose.me`
**Status:** Fully locked — all previously flagged items confirmed by Sanika

---

## Section 1: Navigation & Responsive/Breakpoint Behavior — FINAL

**Breakpoints:**
- Mobile: `< 640px`
- Tablet: `640–1024px`
- Desktop: `> 1024px`

**Header behavior — sticky on all 11 pages, contrast-inverting:**
- Always opaque — no transparent state. Background color inverts to contrast with whatever section is currently behind it.
- Over a Clay Red section (e.g. Hero): nav background = Paper (`#FBF8F1`), logo/text = Clay Red (`#A0392B`).
- Over a light section (Paper/Cream): nav background = Clay Red (`#A0392B`), logo/text = Cream (`#EFE6D3`).
- Border hairline present in both states: `#E5DBCB` on the light nav, `#7E2A20` (Clay Dark) on the red nav.
- Logo mark text in nav: "Sanika Surose" (Playfair Display).
- On project deep-dive / leadership / all-projects gallery pages: the same inverting logic applies if those pages have colored section blocks; otherwise defaults to the light state, with "← Back to Portfolio" / "← Back to Leadership" plus the logo mark replacing the anchor-link nav.

**Homepage nav items:** About / Experience / Projects / Skills / Leadership / Contact — smooth anchor scroll, active-section highlighting as the user scrolls.

**Mobile nav (`< 640px`) — slide-in panel:**
- Hamburger icon top-right, logo top-left, both inside the sticky header (inherits the same contrast-inversion).
- Tapping the hamburger slides a panel in from the side (Cream background, Playfair Display labels).

---

## Section 2: SEO / Meta Basics

**Domain:** `sanikasurose.me`

| Page | Title tag | Meta description | OG image |
|---|---|---|---|
| Homepage | `Sanika Surose — Software Engineer` | "Software engineering student at McMaster building production AI systems and researching model inference. Projects in applied ML and systems performance." (drafted from locked About copy, paraphrased to search-length) | Rose curve mark on Paper/Clay Red background — dedicated 1200×630 static export |
| Project deep-dive (×5) | `[Project title] — Sanika Surose` | Pulled from each project's locked tagline | Shared OG template across non-homepage pages, with the page's title text overlaid programmatically |
| All-projects gallery | `Projects — Sanika Surose` | Short description drawn from the locked gallery spec (spans hackathon + personal work) | Shared template, "All projects" label |
| Leadership role (×4) | `[Role/org] — Sanika Surose` | Drawn from the locked Doc 2 §7 intro blocks (see per-page descriptions below the table) | Shared template, role name overlaid |

**Leadership page meta descriptions (final — drawn from Doc 2 §7 intro blocks, paraphrased to search length):**

| Page | Title tag | Meta description |
|---|---|---|
| `/leadership/deltahacks` | `DeltaHacks 13 Sponsorship — Sanika Surose` | "Sponsor outreach and partnership development for DeltaHacks 13, McMaster's largest hackathon — raising the funds that finance the event and building sponsor relationships worth renewing." |
| `/leadership/design-league` | `McMaster Design League Software — Sanika Surose` | "Software exec for McMaster Design League — maintaining the MDL website (React, Tailwind, Vercel) and CADie, the team's Python Discord bot, for the 36-hour Designathon." |
| `/leadership/space-systems` | `McMaster Advanced Space Systems — Sanika Surose` | "External relations and sponsor outreach for McMaster Advanced Space Systems' CAN-SBX team, flying student experiments on Canadian Space Agency high-altitude balloons." |
| `/leadership/aerial-robotics` | `McMaster Aerial Robotics — Sanika Surose` | "Embedded systems exec for McMaster Aerial Robotics — building the STM32 payload-release firmware and companion-computer bridge for the AEAC Fire Reconnaissance UAS competition." |

**Site-wide technical meta:**
- `<html lang="en">`
- Favicon: the locked small 5-petal crest, Clay Red, per the Logo System spec (Doc 1 §5)
- Standard responsive viewport meta tag
- Canonical URLs per page
- `robots.txt` / `sitemap.xml`: standard allow-all, sitemap listing all 11 URLs

---

## Section 3: Component Behavior Notes — Data Moments

**General rule for all five:** moments re-trigger on scroll rather than firing once, in two patterns (see Doc 1 §4). **Quantitative moments (Piratech, neurosnake-rl) are scroll-linked** — bar fill / counter value map to a 0–1 scroll-progress value, filling 0→100 as the section rises through the viewport and draining back to 0 on scroll up. **The other three (Surose OS, Committr, Doorman) replay on re-entry** via `IntersectionObserver` (play on scroll into view, reset on scroll out; observer stays connected rather than firing once). Both respect `prefers-reduced-motion` by pinning straight to the end-state with no motion. *(Revised per Sanika's requests — see Doc 1 §4.)*

**1. Piratech — pipeline flow animation**
- Visualizes: 23 raw findings → 4 confirmed exploitable, 83% noise reduction
- Behavior: **scroll-linked** — stages resolve left-to-right (raw findings → AI reasoning layer → confirmed results) and the numbers count 23→4 as the visitor scrolls the section up through the viewport, reversing on scroll up
- **Required label:** must display as a self-reported testing result (e.g. "from my own testing during the hackathon"), never presented as a repo-verified metric
- Data source: none — an authored animation, not a real-time feed

**2. neurosnake-rl — version-evolution timeline**
- Visualizes: v0.1 (Snake) → v0.2 (MLP DQN) → v0.3 (CNN) → v0.4 (Double DQN) → v0.5 (experiment DB) → v1.0, plus 8,000+ episodes trained / best score 21
- Behavior: **scroll-linked** — the horizontal timeline draws left-to-right, version markers reveal sequentially, and the episode/score stat ticks up, all bound to scroll position through the section (reverses on scroll up)
- Source: doubly verified (resume bullet + repo commit history) — no labeling caveat needed

**3. Surose OS — SSH terminal screen recording**
- Visualizes: the actual `ssh enter@sanikasurose.me` entry flow into the TUI app
- Behavior: embedded video/gif, autoplays muted on scroll-into-view, loops
- **Status: asset delivered.** The recording is complete and has been converted from `.mov` to both `.mp4` and `.webm` for web compatibility.

**4. Committr — dashboard screenshot**
- Visualizes: Committr's analytics dashboard (contribution stats, streaks, badges) run against the neurosnake-rl repo as a sample — i.e. an example of the analysis Committr performs on a repository
- Behavior: static image, fades/slides in on scroll — no live data binding, since Committr was never deployed
- **Required label:** must be visibly marked as an example of Committr's analysis of a repo (neurosnake-rl as the sample repo) — Committr has no real tracked usage, so this can never read as live user data

**5. Doorman — animated FSM diagram**
- Visualizes: the 6-state machine (`INITIALIZING → CAMERA_UNAVAILABLE/MONITORING → WARNING → LOCKED/PAUSED`)
- Behavior: state nodes and transition arrows draw in sequentially; one active-state highlight pulses through the sequence once
- Source: verified directly from `state_machine.py` — accurate to the actual (partially implemented) system, no caveat needed beyond the "what was built" scoping in Doc 2 §4.5

---

## Section 4: Sitemap — FINAL

```
sanikasurose.me
│
├── /                                  Homepage
│   ├── #hero
│   ├── #about
│   ├── #experience
│   ├── #projects
│   ├── #skills
│   ├── #leadership
│   └── #contact
│
├── /projects                          All-projects gallery
│
├── /projects/piratech                 Featured project deep-dive
├── /projects/neurosnake-rl            Featured project deep-dive
├── /projects/surose-os                Featured project deep-dive
├── /projects/committr                 Featured project deep-dive
├── /projects/doorman                  Featured project deep-dive
│
├── /leadership/deltahacks             Leadership role page
├── /leadership/design-league          Leadership role page
├── /leadership/space-systems          Leadership role page
└── /leadership/aerial-robotics        Leadership role page
```

**11 total pages** — 1 homepage (7 anchor sections) + 1 gallery + 5 project deep-dives + 4 leadership pages.

---

## Section 5: Gallery Graphics — Delegated to Implementer (Confirmed)

> **Confirmed by Sanika.** The all-projects gallery card-graphics decision (what appears on each of the 21 gallery cards — auto-generated card, real screenshot, language badge, etc.) is **delegated to the implementer to design and implement, within the brand-consistency constraints below.**

**Spec:**
- The implementer has creative discretion over the specific graphic treatment for each of the 21 repo cards.
- Constraints: must stay within the locked Doc 1 color system (Clay Red / Cream / Paper / Charcoal / Espresso and the extended/semantic palette), the locked typography (Playfair Display / Roboto / Courier Prime), and the "motion reveals data, never decorates" principle if any motion is involved.
- No fabricated screenshots or misrepresented UI — if a real screenshot isn't available for a given repo, a simpler treatment (e.g. a language badge or auto-generated title card) is preferred over anything that implies functionality that doesn't exist.

---

## Section 6: Analytics

**Locked: Vercel Analytics.** Privacy-respecting, cookie-free page-view tracking, consistent with the site's overall restrained, non-invasive approach to user data (in keeping with Surose OS's own "privacy-preserving analytics" design choice elsewhere in the portfolio).

---

## Section 7: Asset Delivery Status (cross-reference to Doc 1 & Doc 2)

| Asset | Status |
|---|---|
| Large rose-curve logo (SVG) | ✅ Delivered |
| Small 5-petal crest logo (SVG, Clay Red) | ✅ Delivered |
| Surose OS screen recording (`.mp4` + `.webm`) | ✅ Delivered |
| Committr dashboard screenshot | ✅ Delivered — `assets/committr/` |
| Leadership images — DeltaHacks | ✅ Delivered — `assets/deltahacks/` (logo, photobooth, presentation, dino) |
| Leadership images — Design League | ✅ Delivered — `assets/mdl/` (logo + banner) |
| Leadership images — MASS (CAN-SBX) | Logo delivered — `assets/mass/can-sbx-logo.png`; event photos pending |
| Leadership images — Aerial Robotics / Drone Club | Logo delivered — `assets/drone-club/drone_club_logo.png`; event photos pending |
| All-projects gallery card graphics (21 repos) | See Section 5 — delegated to implementer (confirmed) |

---

## Summary of Flagged Items (Doc 3) — All Resolved

1. **Gallery card-graphics decision** — confirmed: delegated to the implementer within brand-consistency constraints (Section 5).
2. **Leadership page meta descriptions** — drafted and added to the Section 2 SEO table.

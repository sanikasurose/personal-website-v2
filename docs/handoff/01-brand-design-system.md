# Handoff Document 1 — Brand & Design System

**Project:** Sanika Surose — Personal Portfolio Website
**Domain:** `sanikasurose.me`
**Tagline / Brand Essence:** "Precision, with a pulse."
**Prepared for:** Fable 5 (implementation partner)
**Status:** Fully locked

---

## 1. Brand Identity

**Brand essence:** "Precision, with a pulse."

**Personality attributes:** precise, grounded, curious, warm, crafted.

**Voice:** Clear, confident, specific — never hype-driven. Every claim carries a concrete fact, not a vibe. (E.g., About copy avoids generic openers like "I'm passionate about technology" in favor of naming the actual role, supervisor, or org.)

**Primary audience:** Technical recruiters and engineers screening for 2027 SWE/AI internships.

**Positioning statement (Hero H1):** "Software engineer working at the intersection of applied AI and systems performance."

---

## 2. Color System

### Primary palette

| Name | Hex | Role |
|---|---|---|
| Clay Red | `#A0392B` | Signature accent |
| Cream | `#EFE6D3` | Page background |
| Paper | `#FBF8F1` | Cards / surfaces |
| Charcoal | `#241E1B` | Primary text |
| Espresso | `#1B1613` | Dark sections (deliberate, not global dark mode) |

> Note: Cream was revised mid-project from an early `#F7F2E9` draft to the final `#EFE6D3` for stronger separation from Paper.

### Extended palette

| Name | Hex | Role |
|---|---|---|
| Clay Dark | `#7E2A20` | Hover / pressed states |
| Rose | `#E0A08F` | Accent on dark (espresso) backgrounds |
| Blush | `#E7D0C3` | Soft-tint surface (gentle emphasis, hovered cards, "current" nav state) |
| Warm Gray | `#6B5D55` | Secondary text |
| Border | `#E5DBCB` | Hairlines / dividers |

> Note: Blush was deepened mid-project from an early `#EFE0D8` to the final `#E7D0C3` to preserve contrast against the revised Cream.

### Semantic colors (data + states)

| Name | Hex | Role |
|---|---|---|
| Sage | `#5A6B4F` | Positive / improvement |
| Amber | `#B4791F` | Attention — large text, icon fills, chart bars, borders only |
| Amber Text | `#8A5A16` | Attention — small text (Amber fails contrast below large-text sizes) |

### Verified WCAG contrast pairs

| Pair | Ratio | Level | Use |
|---|---|---|---|
| Charcoal on Cream | 14.75:1 | AAA | Body text |
| Warm Gray on Cream | 5.67:1 | AA | Secondary text, captions |
| Clay Red on Cream | 6.05:1 | AA (AAA large) | Links, accent text, metrics |
| Clay Dark on Cream | 8.41:1 | AAA | Accent text needing AAA at small sizes |
| Cream on Clay Red | 6.05:1 | AA | Reversed text on buttons/fills |
| Cream on Espresso | 16.09:1 | AAA | Dark sections |
| Rose on Espresso | 8.19:1 | AAA | Accent text/metrics in dark sections only |
| Sage on Cream | 5.16:1 | AA | Positive semantic text |

**Guardrails (non-negotiable):**
1. **Never place Clay Red text on Espresso** — fails at 2.66:1. Use Rose instead in dark sections.
2. **Amber splits into two values** — bright Amber (`#B4791F`) is for large text/fills/borders only (3.31:1 fails for small text); use Amber Text (`#8A5A16`) for small text.

**Usage rules:**
- Clay Red is a scalpel, not a bucket — reserved for accents (links, key metrics, hover states, the logo, one or two focal highlights per view). Never a large fill.
- Rough proportion: ~60% Cream / ~30% Paper + Charcoal structure / ~10% Clay accent.
- Dark (Espresso) sections are optional and deliberate — a designed moment (e.g. footer or a single feature band), not a global dark mode.
- Semantic colors (Sage, Amber) stay in data moments and status indicators only — never used as decorative brand color.

---

## 3. Typography

| Role | Typeface |
|---|---|
| Headlines | Playfair Display (serif) |
| Body | Roboto (clean sans) |
| Data / metrics / code-style elements | Courier Prime (monospace) |

Pairing rationale: serif headlines carry warmth and craft; clean sans body keeps recruiter-facing content fast to scan; monospace is reserved for anything data/metric-flavored, reinforcing the "precision" half of the brand essence.

**Type scale:** delegated to Fable 5. Choose a coherent modular scale (sizes, weights, line-height, letter-spacing per heading level) consistent with the serif/sans/mono system above and the restrained, editorial feel of the brand.

---

## 4. Motion & Interaction Principles

**Core principle:** "Motion reveals data, never decorates."

**Rules:**
- Data moments re-trigger on scroll rather than firing once, in one of two patterns by moment type:
  - **Quantitative moments** (Piratech pipeline 23→4, neurosnake-rl counter) are **scroll-linked** — their progress is bound to scroll position, filling 0→100 as the section rises through the viewport and draining back to 0 as the visitor scrolls up. This matches the Skills banner's own scroll-linked motion (Doc 2 §6).
  - **The other three** (Surose OS video, Committr screenshot, Doorman FSM) **replay on each re-entry** — they play on scroll into view and reset to their start state when scrolled out.
  - Either way: scroll stays native (scroll-linked ≠ scroll-jacking), no looping, and no motion while a moment sits at rest in view. *(Revised twice per Sanika's explicit requests: original "animate once" → replay for all, then quantitative moments → scroll-linked. The logo page-load animation is separate and remains once-per-session.)*
- **One hero moment per section, max** — each section earns a single animated focal point, never several fighting at once.
- **Subtle by default, expressive on the metrics** — UI transitions (hovers, nav) stay quick and understated; the expressive motion budget is spent only on data visualizations that prove the work.
- **Reduced motion is a non-negotiable accessibility baseline** — `prefers-reduced-motion` must be honored everywhere: animations resolve instantly to their end state (bars pre-shrunk, curves pre-drawn, counters at final value). Nothing breaks, nothing moves.
- **No parallax, no scroll-jacking** — both fight recruiter scannability and read as dated; scroll stays native and fast.

**Interaction rules:**
- **Hover:** links/metrics shift to Clay Red with an instant underline draw; cards lift subtly (2–4px) with a soft shadow.
- **Nav:** persistent top nav; active section indicated by a Clay Red marker that slides as the user scrolls.

**The five data-moment specs** (see Handoff Doc 3, Section 3 for full implementation/component behavior):

| Location | Motion | Trigger |
|---|---|---|
| Piratech | Pipeline stages animate left-to-right; numbers count 23 → 4 | Scroll into view |
| neurosnake-rl | Version-evolution timeline draws left-to-right (v0.1 → v1.0); episode/score counter climbs | Scroll into view |
| Surose OS | GitHub contribution grid fade-in, left to right (see Doc 3 for current status) | Scroll into view |
| Committr | Dashboard screenshot (using neurosnake-rl data, labeled "example output") fades/slides in | Scroll into view |
| Doorman | 6-state FSM diagram — nodes/transitions draw in sequentially, one active-state pulse | Scroll into view |
| Logo (page load) | Large rose-curve mark draws itself on, line-by-line, settling into static form | Page load, once per session |

---

## 5. Logo System

**Concept:** A rose curve (rhodonea), inspired by "Surose," traced from Sanika's own hand-drawn iPad artwork — **not** regenerated from the underlying mathematical formula.

- Reference formula (for context only, not for regeneration): `r = 0.25 · cos(1.7θ)`
- **Important:** Sanika intentionally closed an abrupt line-end that the pure mathematical formula produces. The final SVG must trace the iPad drawing exactly, preserving that manual fill — regenerating from the formula would lose this intentional detail.

**Two final marks, both delivered as SVG:**

1. **Large rose-curve graphic** (dense line-art mark)
   - Use: page-load animation — draws itself on (line-by-line reveal, consistent with "motion reveals data"), settling into its static form once loaded.
   - Delivered as vectorized SVG (via tracing, not regenerated from formula).

2. **Small 5-petal crest** (filled mark)
   - Use: favicon / avatar-scale mark only. Reserved sparingly — not used at large format.
   - Color: recolored to Clay Red `#A0392B` to match the brand palette.
   - Delivered as vectorized SVG.

**Required attribution:** "Created by Kim Sun Young from Noun Project." — this credit is for the **logo icon itself only**, not for the site as a whole. It must be displayed, small, in the site footer, and worded/placed so it clearly reads as an icon credit (e.g. tied to the mark or labelled as an icon attribution) rather than as authorship of the website. Standard placement for this kind of required icon credit — unobtrusive but not hidden, and unambiguous about what it covers.

**Asset delivery notes for Fable 5:**
- Both logo files have been delivered as SVG (vectorized from the hand-drawn/PNG source, tracing rather than regenerating from the polar formula).
- Vectorization tool used: **Inkscape**. The constraint that matters downstream is not the tool but that the delivered SVGs trace the original iPad artwork (preserving the manually closed line-end noted above).

---

## Summary of Outstanding Items (Doc 1 scope only)

| Item | Status |
|---|---|
| Logo vectorization (large + small) | ✅ Done — both delivered as SVG (Inkscape) |
| Footer attribution text | ✅ Locked: "Created by Kim Sun Young from Noun Project." — icon credit only, not site authorship |
| Exact type scale (sizes/weights/line-height) | ✅ Delegated to Fable 5 |

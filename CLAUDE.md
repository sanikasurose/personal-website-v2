# CLAUDE.md — sanikasurose.me

Personal portfolio for Sanika Surose. The implementation partner builds off the
locked handoff docs; Sanika is the **sole reviewer**. Nothing merges to `main`
without her approval.

## Spec authority — immutable during implementation

- `docs/handoff/01-brand-design-system.md` — brand, color, type, motion, logo
- `docs/handoff/02-content-copy.md` — all copy, used **verbatim**
- `docs/handoff/03-site-structure-technical-spec.md` — sitemap, nav, breakpoints, data moments, SEO
- `HANDOFF.md` — locked vs. delegated decisions

Non-negotiable rules:
- Copy in **Doc 2 is used word-for-word** — no paraphrase, no "improvements."
- **No fabrication** — no metric, screenshot, or claim that isn't in the docs. Missing → open question, not a gap to fill.
- Deviating from anything marked **locked** → state it in the PR "Spec deviations" field. Never silently resolve.
- The Committr screenshot is an **example of Committr's analysis of the neurosnake-rl repo**, never live user data. Piratech's 23→4 numbers are **self-reported**, labeled as such. The rose-curve logo is **traced from Sanika's artwork — never regenerated** from the formula.

## Stack

- **Astro** (static output) + `@astrojs/vercel` + `@astrojs/sitemap`.
- **Plain CSS custom properties** for design tokens — no Tailwind. Palette/type/motion map 1:1 to Doc 1.
- **Vanilla TS + `IntersectionObserver` + Web Animations API / CSS** for the 5 data moments — no animation library.
- Self-hosted fonts via `@fontsource`: Playfair Display / Roboto / Courier Prime.
- Vercel Analytics (Doc 3 §6).

## Workflow

- **One branch per issue**: `feature/<component>` or `feature/<slug>-page`. Page branches fork an updated `main` only after their component dependencies are merged. Never one branch per phase.
- **Squash merge only.** `main` is protected: 1 approval, dismiss stale approvals, resolve conversations, no force-push, no deletion.
- Every PR uses `.github/pull_request_template.md` — issue + doc section, and **Spec deviations (required field, "None" if none)**.
- Tracking board: GitHub Project **"sanikasurose.me build"** — `Backlog` / `Blocked` / `In Progress` / `In Review` / `Done`.

## Skills & tools — use these, by stage

Reach for as many as genuinely apply. `ponytail` governs everything: the laziest solution that still meets the spec.

| Stage | Skills / tools |
|---|---|
| Design tokens & shared components | `frontend-design` (non-templated visual direction), `design-system` (token architecture), `ui-ux-pro-max` (type/spacing/a11y), `ui-styling` (accessible patterns e.g. mobile nav panel), `brand` (check output against Doc 1) |
| Data moments & diagrams | Excalidraw MCP (author the Doorman FSM + Piratech pipeline reference art), `ui-ux-pro-max` (data-viz patterns) |
| SEO / OG images | `banner-design` (1200×630 OG template within the locked palette) |
| Deploy | `vercel:setup` (scaffold), `vercel:deploy` (preview per PR), `vercel:logs` (debug) |
| Before opening any PR | `ponytail-review` (cut over-engineering), `simplify` (quality pass), `web-design-guidelines` (a11y/UX audit), `verify` / `run` (run the site, confirm data moments + responsive) |
| On review (Sanika's gate) | `code-review` (correctness), `security-review` (PRs touching analytics/tokens/config) |

**Not in the default flow** (available if a specific need arises): ClickUp, Slack, Google Drive, slides, loop/schedule, claude-api, vercel-react/composition-patterns (Astro ships minimal React).

## Definition of Done (every issue)

- [ ] Copy matches Doc 2 verbatim — pages only
- [ ] Responsive at all 3 breakpoints (Doc 3 §1: mobile <640 / tablet 640–1024 / desktop >1024)
- [ ] `prefers-reduced-motion` honored, resolves to end-state — motion/data-moment issues only
- [ ] No invented content beyond the handoff docs
- [ ] PR states issue + doc section, and deviations (required)

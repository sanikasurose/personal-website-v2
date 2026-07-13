# Handoff Document 2 — Content & Copy

**Project:** Sanika Surose — Personal Portfolio Website
**Domain:** `sanikasurose.me`
**Tagline:** "Precision, with a pulse."
**Status:** Fully locked — all previously flagged items confirmed by Sanika (see summary at end of document)

**Standing rule governing every claim in this document:** No fabrication, ever. Every metric is either source-cited to an exact repo file/line, or explicitly labeled as Sanika's own recollection/self-reported testing rather than a verified repo metric. UNKNOWN is the correct answer wherever something isn't documented.

---

## 1. Homepage — Hero

- **Eyebrow:** `SOFTWARE ENGINEER · McMASTER '29`
- **Display:** `Sanika Surose`
- **H1:** `Software Engineering @ McMaster University`
- **Supporting line:** `Currently a SWE Intern at TranQuility Inc, and a Research Assistant under Dr Charles Welch at McMasterU.`
- **CTAs:** `View Projects` · `Contact`

*(Leads with the cost/impact framing per Sanika's explicit preference over the scale/infrastructure framing.)*

---

## 2. Homepage — About

`I'm a software engineering student at McMaster University, currently splitting my time between building production AI systems at TranQuility and researching model inference under Dr. Charles Welch. The end goal is machine learning, so I'm currently focused on strengthening my foundation in software engineering and machine learning fundamentals.`

`Outside of shipping code, I'm on the sponsorship team for DeltaHacks and sit on the exec teams for McMaster's Design League, Advanced Space Systems, and Aerial Robotics & Drone Club — mostly because I like being in rooms where people are building things.`

*(Locked as fully professional — no additional personal/hobby detail, per Sanika's explicit choice.)*

---

## 3. Homepage — Experience

**Section intro:** `Exploring AI through research while building strong software engineering fundamentals in industry.`

**Role block 1 — TranQuility Inc.**
`Software Engineer Intern — Full-Stack · May 2026–Present`

`Cut AI feature costs 40x and latency from 60+ seconds to 5–10 seconds by switching to cheaper models, optimizing token usage, and parallelizing agent calls.`

**Role block 2 — McMaster University, Research Assistant**
`Undergraduate ML Research Assistant · Supervised by Dr. Charles Welch · May 2026–Present`

`Built crash-safe inference pipelines for a self-hosted Qwen3-8B model on a 4×H100 GPU cluster, processing 5,000+ samples with fault-recovery logging, and prototyped an emotion classification model across 5,427 samples and 28 categories.`

*(Per Sanika's confirmation, the "fine-tuning open-source language models under 25B parameters" clause has been removed — she is not doing that work yet.)*

Both role blocks intentionally open with the same rhythm (role/title/date, then a dense proof-heavy paragraph, no resume-speak bullets) to create equal visual weight between TranQuility and the Research Assistant role, per the brand's Experience-section spec.

---

## 4. Featured Projects (5) — Deep-Dive Pages

Each follows the locked 7-section template: **Title + Tagline · Meta Row · The Problem · What Was Built · Technical Highlights · Data Moment (verified metrics) · Reflection.**

### 4.1 Piratech — `/projects/piratech`

**1. Title + Tagline**
Piratech
*Connect your repo. See why it's exploitable.*

**2. Meta Row**
- Timeframe: April 24–26, 2026 — Hacktech 2026, Caltech
- Role: Team project (4 people) — Sanika's scope: pipeline architecture, Semgrep integration, WebSocket broadcast layer, false-positive filtering logic
- Tech stack: Python, FastAPI, Semgrep, K2-Think-v2, WebSockets, React/Vite/Tailwind, Docker, Vultr
- Links: GitHub · Devpost

**3. The Problem**
Static analysis tools have a precision problem — Semgrep fires hundreds of findings, and triaging which are actually exploitable takes senior-engineer judgment, not a scanner. Piratech automates that judgment call.

**4. What Was Built**
Two-layer pipeline (Semgrep detection → K2-Think-v2 exploitability reasoning). Sanika's scope: pipeline architecture, Semgrep integration, WebSocket broadcast layer, false-positive filtering logic. (Teammates built the Backboard memory layer, GitHub webhook receiver, and frontend UI — explicitly excluded from this copy since they are not Sanika's contribution.)

**5. Technical Highlights**
Parallel analysis with cross-thread WebSocket broadcasting; scan-scoped WebSocket isolation.

**6. Data Moment (verified metrics)**
23 raw findings → 4 confirmed exploitable — 83% noise reduction.
**Labeling requirement:** these are Sanika's own testing numbers from the hackathon — self-reported, not a repo-committed metric. Shown clean on the public page; sourcing caveat (self-reported, not CI/README-verified) documented internally here for Fable 5's reference, not displayed publicly as a hedge.

**7. Reflection**
Twelve hours before the deadline, our team scrapped a full day of work on a CAD plugin for architects and pivoted to Piratech. It wasn't hitting YC's actual challenge — reimagining an existing company as an AI-native product — as well as it needed to, and a security analyzer that reasons about which findings actually matter was a much better answer.

Rebuilding with that little time left meant real tradeoffs. The pipeline works, but I know where we kept things simple to ship in time. This is the project I'd most want to go back and actually finish, not just demo.

If I'd done one thing differently: stress-test the idea against the brief earlier, before we were a day deep into building it.

> **Naming note for Fable 5:** the project's internal code (`CLAUDE.md`, FastAPI app title, CI assertions) still references the old name "SentinelAI" — the public-facing name is finalized as **Piratech**. This is a docs/code-vs-brand naming discrepancy, not a copy error.

---

### 4.2 neurosnake-rl — `/projects/neurosnake-rl`

**1. Title + Tagline**
neurosnake-rl
*From the classic Snake game → Deep Reinforcement Learning → Reproducible RL Research Pipeline*
(Tagline verbatim from README — structural rather than prose, kept intact.)

**2. Meta Row**
- Timeframe: February–March 2026
- Role: Solo project (all commits authored by Sanika; no team credits in repo)
- Tech stack: Python, PyTorch, NumPy, SQLite, Matplotlib, Python Turtle
- Links: GitHub — `github.com/sanikasurose/neurosnake-rl`. No live demo (not applicable for this project type).

**3. The Problem**
Most reinforcement learning tutorials stop once the model trains. Real ML systems demand more — reproducibility, experiment tracking, evaluation pipelines, structured analysis. This project asks what it actually takes to turn an RL agent into a proper research workflow, bridging reinforcement learning, ML engineering, and analytics engineering.

**4. What Was Built**
What started as a playable Turtle-based Snake game evolved into a full RL experimentation framework:
- A headless Snake environment with a Gym-style interface (reset/step/get_state) and shaped rewards for food, death, and distance-to-food
- A CNN-based Double DQN agent — policy and target networks, frame stacking for temporal awareness, experience replay, epsilon-greedy exploration, and soft (Polyak) target updates
- A full training pipeline with CLI hyperparameters, seeding, and checkpointing on both best-score and rolling-average breakthroughs
- A SQLite-backed experiment tracking system with a normalized schema (experiments/hyperparameters/episodes) logging every run
- An analytics layer for convergence detection, hyperparameter analysis, and data-integrity validation
- Deterministic evaluation tooling, including a batch leaderboard across all saved checkpoints

**5. Technical Highlights**
1. Double DQN with soft target updates — decouples action selection from action evaluation to reduce Q-value overestimation, using Polyak averaging instead of periodic hard copies.
2. SQL-window-function convergence detection — a rolling 10-episode average computed via a window function to identify exactly where training converged, alongside automated integrity checks (nulls, orphaned rows, duplicates).

**6. Data Moment**
Version-evolution timeline (v0.1 Snake game (Turtle) → v0.2 Basic MLP DQN → v0.3 CNN + Frame Stacking → v0.4 Double DQN → v0.5 Experiment DB + SQL analytics → v1.0 Full RL experimentation pipeline), paired with **8,000+ episodes trained, best score 21** — this stat appears on Sanika's resume and is consistent with the project's own scope (no committed benchmark number exists in-repo, so the resume is the source of record).

**7. Reflection**
This one started as a Turtle Snake game I'd already had lying around, and it kept growing past where I meant to stop. Every time I got the agent training, I'd find the next gap — no way to compare runs, no record of what hyperparameters actually worked, no way to tell if a change helped or I just got lucky on a seed. So I kept building: replay buffer, then Double DQN, then a database to track every run, then analytics to make sense of it all.

By the end it wasn't really a Snake game anymore. It was closer to asking what it actually takes to run an ML experiment properly instead of just watching a model train and calling it done.

If I'd started with that question instead of arriving at it six versions in, I probably would've designed the experiment tracking from day one instead of bolting it on after the fact.

---

### 4.3 Surose OS — `/projects/surose-os`

**1. Title + Tagline**
Surose OS
*An SSH-accessible portfolio. `ssh` in and you get a navigable terminal application — projects, experience, about, guestbook, contact — instead of a shell.*

**2. Meta Row**
- Timeframe: two build bursts — May 20–29, 2026, then July 4–6, 2026 (35 total commits, all solo)
- Role: Solo project
- Tech stack: Go, Wish, Bubbletea, Lipgloss, Glamour, SQLite (pure-Go driver, no cgo)
- Links: `ssh enter@sanikasurose.me` (domain now confirmed/purchased — see Doc 3). Repo: `https://github.com/sanikasurose/surose-os`

**3. The Problem**
Most engineering portfolios are a templated website or a GitHub profile with a few pinned repos — neither says much about how someone actually builds things. Surose OS is a small system instead: an SSH server, a hand-rolled terminal UI, and a visual identity built to look nothing like a system log. The format itself is part of the pitch.

**4. What Was Built**
An SSH-accessible TUI portfolio — visitors SSH in with no password prompt and land directly in a navigable app:
- Screen routing across Home, About, Experience, Projects, Guestbook, and Contact
- A home screen with a live visitor counter and a GitHub contributions grid
- A `hisanika>` command prompt supporting navigation commands, project lookups, and clipboard copy
- A SQLite-backed guestbook with persisted, character-limited visitor messages
- Real GitHub stats (streak, stars, contribution calendar) pulled live via GraphQL/REST
- Privacy-preserving session analytics — no raw visitor identifiers stored
- Markdown-rendered project detail pages with a custom theme
- Full keyboard navigation and deploy tooling for a live systemd-managed server

**5. Technical Highlights**
1. Background stats cache with per-session immutable snapshots — GitHub data refreshes on a background ticker rather than per request; each SSH session captures one snapshot at connect time and reads from it for the session's life, with graceful degradation on fetch failure.
2. Privacy-preserving analytics via salted hashing (no raw visitor identifiers stored).

**6. Data Moment**
Locked as: **SSH terminal screen recording** — the actual `ssh enter@sanikasurose.me` entry flow into the TUI app, embedded video/gif, autoplays muted on scroll-into-view, loops. Status per Doc 3: recording has been completed and converted to `.mp4` + `.webm`. (Note: an earlier session floated "GitHub contribution grid fade-in" as an alternate data-moment concept for this project before the screen-recording approach was finalized — the screen recording is the locked choice.)

**7. Reflection**
Most portfolios are a templated site or a GitHub profile with a few pinned repos — neither really shows how someone builds things. I wanted something that felt like a small system instead of a slideshow: an SSH server, a terminal UI built from scratch, deliberately styled to look nothing like a system log.

I built it in two separate bursts about five weeks apart, and coming back to it the second time was its own lesson — re-reading my own session handling and SQLite config after a gap is basically a preview of what it's like to inherit someone else's code. If anything, it made me tighten things up rather than leave them clever-but-unclear.

The part I still want to finish properly is the domain — the whole point is `ssh in`, and until that's live, it's a system with no front door.

---

### 4.4 Committr — `/projects/committr`

**1. Title + Tagline**
Committr
*A multi-user GitHub developer activity dashboard that surfaces real impact — lines shipped, language trajectory, coding hours, PR velocity, and team share — not just commit counts.*
(Source: `README.md:1-3`)

**2. Meta Row**
- Timeframe: April 2 – June 12, 2026 (103 commits)
- Role: Solo project
- Tech stack: Spring Boot 3.5.13, Java 21, Spring Data JPA/Redis/Security/Web/Validation, Flyway, PostgreSQL, Testcontainers · Angular **21** (verified via `package.json`, not the README's incorrect "Angular 19"), chart.js, ng2-charts, RxJS, TypeScript, Tailwind CSS, Vitest · Docker Compose, Jenkins CI, Render (not actively deployed)
- Links: GitHub. No live demo — README explicitly states "Not currently deployed."

**3. The Problem**
I picked Committr specifically because I wanted hands-on depth with a stack I hadn't used together before — Spring Boot, Angular, Redis, Jenkins, Flyway. Rather than a toy CRUD app, I wanted something with a real reason to need each piece: multi-user auth, background jobs, caching, migrations. GitHub activity tracking gave me that shape — a dashboard that actually surfaces developer impact instead of just commit counts, but really this project's purpose was learning the stack it was built with.

**4. What Was Built**
- GitHub OAuth sign-in; tokens encrypted at rest (AES-256)
- Repo tracking — add any GitHub repo with access; data ingested automatically
- Analytics dashboard — team contribution share, language trend, coding-hours heatmap, commit frequency, PR velocity
- Public profile + embeddable SVG badge
- Dark UI (Tailwind CSS v4)
- Redis-backed session management; scheduled background ingestion every 6 hours; Flyway migrations V1–V5

**5. Technical Highlights**
1. AES-256-GCM authenticated encryption for OAuth tokens at rest (random 12-byte IV per encryption, 128-bit GCM auth tag).
2. Duplicate-repo race condition handled at the DB constraint level — a unique DB constraint plus `DataIntegrityViolationException` translation to HTTP 409, rather than relying solely on an application-level existence check.
3. Redis caching layer for computed analytics (30-minute TTL) and badges, with explicit per-contributor invalidation.

**6. Data Moment**
Dashboard screenshot **using neurosnake-rl as the sample repo**, clearly labeled as an example of the analysis Committr runs on a repository (e.g. "example: Committr's analysis of the neurosnake-rl repo") — Committr itself was never deployed and has no real tracked user data, so this must never read as live analytics. (An earlier candidate screenshot showed real teammates' names/commit percentages from Piratech and was deliberately dropped to avoid exposing teammates' contribution data on a public recruiting site.)

**7. Reflection**
I picked this stack piece by piece, on purpose. Spring Boot because I wanted real backend depth beyond what I'd done before — proper layered architecture, JPA, migrations with Flyway instead of hand-rolled schema changes. Redis because I wanted to actually feel the difference caching makes, not just read about it — sessions and analytics results both live there now, and watching dashboard load times change based on cache hits made that click in a way tutorials never did. Angular over something more familiar because I wanted exposure to an opinionated, batteries-included frontend framework instead of defaulting to what I already knew. Jenkins and Docker Compose rounded it out — wiring up CI and containerized local dev end to end, even though the deploy configs never ended up active.

The token encryption and the duplicate-repo race condition were the two spots where I learned the most by actually getting it wrong first — the naive existence-check approach let duplicates slip through under concurrent requests, and fixing it properly meant pushing the constraint down to the database instead of trusting application logic to catch everything.

It's not deployed, and that's fine — this one was never about shipping to real users. It was about being able to say I've built with this exact stack, for real, not just followed a tutorial.

---

### 4.5 Doorman — `/projects/doorman`

**1. Title + Tagline**
Doorman
*macOS presence-based screen locker. Locks the screen when you leave your desk.*

**2. Meta Row**
- Timeframe: June 14–15, 2026 (~9.5 hours across 6 commits)
- Role: Solo project
- Tech stack: Python ≥3.11, MediaPipe, OpenCV, `face_recognition`, Typer, `rumps`, PyObjC; launchd LaunchAgent
- Links: GitHub. No live demo — local macOS daemon, not a hosted service.

**3. The Problem**
The goal, per the project's own PRD: automatically lock the screen when the user leaves their desk, only suppress locking when the user's own (or a trusted) face is detected, avoid false positives from active sessions/poor lighting/brief absences, and be observable, configurable, and well-structured enough to demonstrate production-quality engineering. Most of Sanika's other projects live in the browser or an API layer; Doorman was a chance to work with a camera feed directly, do real-time detection, and build something that runs as a background system daemon instead of a request-response app. The screen-locking use case was the vehicle — the actual goal was the computer vision itself.

**4. What Was Built — scoped strictly to what's actually implemented**
- 6-state FSM (`INITIALIZING → CAMERA_UNAVAILABLE/MONITORING → WARNING → LOCKED/PAUSED`), transitions, actions, atomic `status.json` writes
- Camera + MediaPipe face detection with startup health check and retry
- Session guard (HID idle-time check, video-call process detection, screensaver detection)
- Locker (osascript lock command, already-locked check, retry-once) and notifier (osascript notifications)
- Config loader/validator, rotating logger, main daemon loop with pause-flag polling, camera backoff, and dynamic FPS scaling

**Explicitly excluded from this copy** (specced in the PRD but not implemented — stub files only): face recognition/enrollment, statistics logging, the CLI, and the menubar app. Per the no-fabrication rule, these are never described as built.

**5. Technical Highlights**
1. Rolling-window presence smoothing instead of a hard timer — absence is decided by counting failed-detection frames in a fixed-length window, requiring most of the recent frames to be absent before entering `WARNING`, so a single missed frame during a real absence doesn't reset a countdown.
2. Dynamic FPS scaling + exponential camera backoff in the main loop, to reduce resource use during long idle/monitoring periods.
3. File-based IPC with atomic status writes — the daemon (and any future CLI/menubar) communicate only through files, with `status.json` written via temp-file-then-replace for atomicity.

**6. Data Moment**
Animated 6-state FSM diagram — state nodes and transition arrows draw in sequentially, one active-state highlight pulses through the sequence once. Source: verified directly from `state_machine.py`; accurate to the actual (partially implemented) system, no additional labeling caveat needed beyond the "what was built" scoping above.

**7. Reflection**
I build a lot of full-stack, web-shaped things — React, APIs, databases. Doorman was deliberately different: I wanted to see what I could do outside that lane, and OpenCV felt like the right place to start. Working with a live camera feed is a different kind of problem than anything I'd built before — you're not waiting on a request, you're constantly polling reality and deciding what it means in real time.

The state machine ended up being the most interesting part of that. Presence isn't a clean signal — a bad camera frame, a person turning their head, a moment of bad lighting can all look like "gone" for a split second. Getting that right meant thinking in terms of rolling windows and thresholds instead of a simple boolean, which was new territory for me.

I stopped after the core detection loop and state machine were solid — face recognition, a CLI, a menubar app, and real logging are all still just specced out, not built. That's honestly fine for what this project was for me: proof that I can pick up a completely different domain and build something real in it, not a finished product. I'd like to come back and actually finish it at some point.

---

## 5. All-Projects Gallery — `/projects`

**Spec (locked):**
- Layout: vertical timeline, most recent → oldest
- Dot spacing reflects real time gaps between projects
- Hackathon vs. personal projects are color-coded on one shared timeline
- Featured projects (the 5 above) get bigger dots, linking to their deep-dive pages
- Non-featured projects expand an inline card: title, description, tech stack, category, GitHub/Devpost links
- Hackathon/personal split across all 21 repos: 4 hackathon, 17 personal (2 — SeamSecure and clAIrity — flagged as inferred classification rather than explicitly documented)

**Card graphics (21 repos):**
> **Confirmed by Sanika:** delegated to the implementer to design and implement, within the locked brand constraints (Doc 1 color/typography system, and "motion reveals data, never decorates" for any motion). Implementer chooses the specific treatment per card — auto-generated title card, real screenshot, or language badge — with the hard rule that no fabricated screenshot or implied functionality is shown for a repo that doesn't have it (see Doc 3, Section 5).

---

## 6. Skills Section

**Format:** single continuous banner, all 31 technologies mixed — no category grouping.
**Motion:** continuous auto-scrolling marquee — the full row scrolls horizontally left-to-right at constant speed on a seamless infinite loop (the list is duplicated so one copy enters from the left as the other exits right, with no visible reset or jump). Pauses on hover/focus. *(Per Sanika: this banner is a deliberate exception to Doc 1 §4's "no looping / no constant motion" rule — that rule still governs the five data moments, which stay scroll-linked / replay. Only the skills banner loops.)*
**Display:** logo **and** name — each technology shows its logo followed immediately by its name to the right (e.g. Python logo + "Python"). *(Revised from the earlier "icon only" per Sanika.)*
**Reduced motion:** no auto-scroll — a single static row, horizontally scrollable by hand so every skill stays reachable.

**Full technology list (31):**
Python, SQL, Java, C/C++, TypeScript (Node.js), Bash, FastAPI, LangChain/LangGraph, React, Spring Boot, Angular, Microsoft Azure, AWS, Docker, Git, GitHub Actions, Jenkins, Linux, PostgreSQL, Redis, MySQL, SQLite, Qdrant, pandas, NumPy, scikit-learn, SciPy, PyTorch, TensorFlow, Transformers, Matplotlib

> Note: most of these are on Sanika's resume; **Angular** is a verified addition (confirmed via Committr's `package.json`), not yet on the resume, added because it's a real, verifiable skill. *(The list totals 31; an earlier draft's "29 / 28-on-resume" count was stale — corrected to match the actual locked list. If the exact resume-vs-added breakdown matters, Sanika can specify it.)*
> Implementation note: since there are no name labels, a complete, polished icon set is needed for all 31 — most are covered cleanly by simple-icons or devicon (SQL has no product logo, so it uses a generic database mark; LangChain/LangGraph and Qdrant use their official simple-icons marks).

---

## 7. Leadership Section

**Homepage section:** brief list of all 4 roles (org + role + dates), each clickable into its own page.

**Format (locked):** diary format for all 4 pages — an intro block (written in Sanika's voice: no em dashes, no colons, conversational tone) sits above a chronological diary of entries, starting from the acceptance date and growing over time as new events occur.

### 7.1 DeltaHacks 13 — Sponsorship Exec — `/leadership/deltahacks`
*June 2026 – Present*

**Intro block:**
> I'm part of sponsor outreach and partnership development for DeltaHacks 13, McMaster's largest hackathon. That means contacting companies to raise the funds that finance the event, and building relationships sponsors actually want to renew instead of treating as a one-off ask. I've been to five hackathons myself as a participant before taking on this role, so I show up with both sides of the table in mind. I know what makes sponsors feel genuinely supported, and I know what actually gets students to stop at a sponsor booth instead of walking right past it. Closing that gap is really the whole job, making sponsor value clear while keeping the student experience just as much of a priority.

**Diary entries:**
> Friday, June 12 — Accepted onto the DeltaHacks 13 Sponsorship team.
> June 24 — First team meeting.
> Since then — Weekly meetings to decide on sponsors for DeltaHacks 13.

**Images:** last year's DeltaHacks event photos, via an `assets/` folder — Fable 5 selects from photos Sanika provides.

### 7.2 McMaster Design League — Software Exec — `/leadership/design-league`
*June 2026 – Present*

**Intro block:**
> I maintain and improve the software systems that support MDL's flagship event, Designathon, a 36-hour student design competition. My work covers two areas. One is the MDL website, built with React, JavaScript, and Tailwind and deployed on Vercel. The other is CADie, our Discord bot written in Python that automates team communication. I also help troubleshoot software issues across the team, everything from deployment problems to bot behavior, so the rest of MDL can focus on running events instead of debugging infrastructure.

**Diary entries:**
> June 10 — Accepted onto McMaster Design League.
> June 29 — First general meeting.
> July 2 — First software subteam meeting.

**Images:** `assets/` folder approach, same as DeltaHacks.

### 7.3 McMaster Advanced Space Systems (MASS) — CAN-SBX Outreach Team — `/leadership/space-systems`
*May 2026 – Present*

**Intro block (final):**
> I handle external relations and sponsor outreach for McMaster Advanced Space Systems' CAN-SBX team, a competitive student space engineering program flying experiments on Canadian Space Agency high-altitude balloons. My focus is securing the funding and partnerships that keep the team's active projects running, building relationships with sponsors that hold up over time rather than treating each ask as a one-off. Alongside that, I do broader student outreach for the team, helping build visibility and engagement beyond just the sponsor side. This role gives me a second lane of practice translating technical projects into a pitch companies actually want to back.

*(The CAN-SBX description was independently sourced from SEDS Canada's own program page, not invented. Earlier drafts included a DeltaHacks comparison and a longer CAN-SBX explanation — both were removed per Sanika's request, and a broader-student-outreach sentence was added.)*

**Images:** no images yet — explicitly pending real events (page launches photo-light by design; the diary format is meant to grow).

### 7.4 McMaster Aerial Robotics and Drone Club — Embedded Systems Exec — `/leadership/aerial-robotics`
*July 2026 – Present*

**Intro block (final, future tense per Sanika's request since the role hasn't started yet):**
> As Embedded Systems Exec for McMaster Aerial Robotics, I'll be working on the onboard software stack for our entry in the AEAC Fire Reconnaissance UAS competition, everything that runs on the drone outside the flight controller itself. My main focus is firmware, building the payload-release controller for our STM32, a safety-gated state machine that only fires the release latch once explicitly armed, with a hard fault path that locks out on any anomaly. I also work on the companion-computer side, bridging commands like ARM, RELEASE, and RETRACT down to the payload hardware, and the vision pipeline that fuses depth and camera data to localize targets in flight. The work lives at the boundary of hardware and software, keeping a state machine deterministic enough that a stuck servo or a dropped connection fails safe instead of failing silent.

**Images:** no images yet — role hasn't started (pending real events).

---

## 8. Contact Section

**Format:** simple link list — **LinkedIn, GitHub, mailto:** link. No contact form, no booking tool. Lives as a homepage section (`/#contact`), not a standalone page.

**Link count (locked):**
- **Homepage `/#contact`:** 3 links — LinkedIn, GitHub, mailto.
- **Every other page (5 project deep-dives, 4 leadership pages, `/projects` gallery):** 4 links — the same 3 plus a link back to the homepage (`/`).

The 4th link always routes visitors back to the homepage, since the contact section itself only lives there.

---

## Summary of Flagged Items Requiring Sanika's Confirmation (Doc 2)

All previously flagged items are now resolved:
1. Gallery card-graphics — confirmed: delegated to the implementer to design and implement within the locked brand constraints.
2. Contact section — confirmed: 3 links on the homepage (LinkedIn/GitHub/mailto), 4 on every other page (+ a link back to the homepage).

Resolved earlier: neurosnake-rl full copy found and added; Surose OS reflection found and added (plus repo link corrected); Doorman reflection found and added; MASS/CAN-SBX intro finalized; fine-tuning clause removed from Experience per Sanika's confirmation; Hero, About, and Experience-intro copy updated per Sanika's direct edits; DeltaHacks role corrected to "sponsorship team" (not "lead sponsorship"); TranQuility Experience paragraph confirmed as final, flag removed.

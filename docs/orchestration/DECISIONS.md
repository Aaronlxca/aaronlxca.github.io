# Luminous Intelligence — Decision Register and Phase State

Single source of continuity for OpenCode, Codex and ChatGPT sessions. The complete governing plan is [MASTER-DIRECTIVE.md](MASTER-DIRECTIVE.md) — authoritative; read it rather than paraphrasing it.

## Project state at a glance

| Item | Value |
|---|---|
| Repository | `aaronlxca.github.io` — dev branch `codex/luminous-evolving-world` |
| Identity | The Pragmatic Visionary / Luminous Intelligence / Atmospheric Bento |
| Original artistic authority | commit `489b79dc` (`backup/pre-evolving-world`) |
| Current phase | Phase 0 — Orchestration and Environment Readiness |
| Next authorized action | Phase 2 (design reference extraction) — **authorized** |
| Deployment | Blocked by permission policy; requires explicit owner authorization and a config change |

## Approved decisions (Phase 0, authorized 2026-12-03)

1. **Orchestrator reasoning:** `opencode-go/glm-5.3#high` — approved by the owner after flagging that the requested `medium` variant does not exist for this model.
2. **Seven-agent native OpenCode orchestration** approved: orchestrator (primary) + design-planner, ui-composition, implementation, motion-rendering, qa-reviewer, repo-manager (subagents). No external orchestration platforms.
3. **Project-scoped configuration** approved: `.opencode/opencode.jsonc`, `.opencode/agents/*.md`, `.opencode/commands/*.md`, committed to the development branch. Nothing else in the repo was modified.
4. **Node.js upgraded to v22.23.5 LTS** (MSI, approved system change; npm 10.9.9) and pinned dependencies installed (`npm ci --ignore-scripts`, Playwright Chromium 143 installed).
5. **Session workspace** moved to the repository (local workspace; cloud not available/economical).
6. **Ripplix Pro subscription: deferred.** Motion research uses the reference sites' own recordings and native generation meanwhile.
7. **Circle reference: Circle.com, the financial technology company.** Circle.so is excluded. GradientDeck's "Circle" spec was verified to be Circle.so ("audience management, member lists, trusted by top communities") and **must not be used**. No GradientDeck specs exist for DCVC, Chemistry, New Ventures, Microdose, or Alethia — custom browser extraction required.
8. **Swishy: deferred** (account creation and paid usage). Use free research and native generation capabilities.
9. Git 2.56.1, GitHub CLI 2.106.0 (authenticated, `repo` scope), Python 3.13.17 verified — **not reinstalled**, per authorization.

## Model and reasoning allocation (verified live 2026-12-03)

| Agent | Model | Cost in/out per M tokens |
|---|---|---|
| Project Orchestrator | `opencode-go/glm-5.3#high` | $1.40 / $4.40 |
| Design Planner | `opencode-go/glm-5.3#high` | $1.40 / $4.40 |
| UI & Composition | `opencode-go/kimi-k3.1-pro#high` | $2 / $10 |
| Implementation | `opencode-go/gpt-6-luna#high` | $0.10 / $0.50 |
| Motion & Rendering | `opencode-go/glm-5.3#high` | $1.40 / $4.40 |
| Independent QA | `opencode-go/claude-haiku-5-5#high` | $0.10 / $0.50 |
| Repository Manager | `opencode-go/glm-5.3-flash#low` | $0.15 / $0.50 |
| Escalation reserve | `opencode-go/gemini-4-argon` ($4/$20), `#max` variants | exceptional tasks only, owner approval required |

`steps` budgets (procedural safeguards, not spending caps): design-planner 12, ui-composition 10, implementation 14, motion-rendering 12, qa-reviewer 10, repo-manager 8. Orchestrator: no step limit (primary, session-scoped).

## Human approval boundaries (MASTER-DIRECTIVE §18)

1. Orchestration configuration — **APPROVED 2026-12-03** (this register).
2. Formal design brief — **APPROVED 2026-12-03 (boundary #2 closed)**.
3. Reference research synthesis — **APPROVED 2026-12-05 (boundary #3 closed)**.
4. Low-fidelity wireframes — **presented 2026-12-05 (boundary #4 active)**.
5. Motion storyboard — pending.
6. Typography and color — pending.
7. Materials and environmental artwork — pending.
8. High-fidelity compositions — pending.
9. Measured implementation + material deviations — pending.
10. Implemented motion — pending.
11. Final quality review — pending.
12. Deployment authorization — pending (technically denied until an owner config change).

Approval of an earlier phase never implies approval of a later one.

## Enforcement honesty (MASTER-DIRECTIVE §6.3)

**Technically enforced** (permission rules in `.opencode/opencode.jsonc` and per-agent lists): production push/merge/checkout denials (`git push origin main*`, `git push --all/--mirror`, `git merge *`, `git checkout main`), per-agent read/write/shell scopes, ask-gated git writes and PR creation, ask-gated image/video generation, specialist inability to edit `.opencode/**` (repo-manager explicitly denied).

**Instruction-based** (explicitly *not* technical guarantees): phase sequencing, approval-boundary stops, minimal-context delegation, retry limits, cross-platform usage discipline, `steps` budgets as process limits. Shell always runs with host user authority; the OpenCode scanner and allowlists are best-effort containment, so broad shell is denied by default on every specialist and narrowly allowlisted.

## Phase-state register

| Phase | Status | Notes |
|---|---|---|
| 0 — Orchestration and environment readiness | **In validation** | Config created; Node 22 + dependencies + Chromium installed; see validation log below |
| 1 — Design brief | **Draft complete — presented for owner approval (2026-12-03)** | Revised project strategy amendment applied to BRIEF.md; awaiting owner confirmation. Impeccable shape brief written to docs/design/phase-1-brief/BRIEF.md by design-planner; open decisions 1–6 presented to the owner; approval boundary #2 active — no Phase 2 work begun. |
| 1 — Design brief | **APPROVED (boundary #2 closed, 2026-12-03)** | Amended brief and revised project strategy approved; open decisions 1–6 resolved by the owner (see Phase 1 acceptance log). |
| 2 — Design reference extraction | **APPROVED (boundary #3 closed, 2026-12-05)** | All seven references extracted (5 complete, 2 partial, disclosed); rendered evidence captured (54 JPEGs, 4.4 MB, zero failures); SYNTHESIS.md + REPORT.md on the strong tier; vision-capability limitation disclosed. Boundary #3 approved by the owner. |
| 3 — Structural wireframes | **Draft complete — presented for owner structural selection (boundary #4)** | Low-fidelity wireframes produced by the design-planner (both waves): 18 chapter alternatives (3 per chapter) + shared navigation proposal (3 states), delivered as grayscale browser-viewable HTML boards (wireframes-a.html, wireframes-b.html) + WIREFRAMES.md spec (conventions, per-alternative tables, 12 open decisions, comparative guidance). Real content lengths only; no color, artwork, or production animation; future Projects slots clearly labeled as placeholders. Awaiting owner structural selection. |
| 4–11 | Not started | Sequenced by MASTER-DIRECTIVE.md §17 |

### Phase 0 validation log

Validated 2026-12-03 by the Phase 0 executing session:

- **Workspace:** session Location moved to the repository; project config, agents, commands, and `.agents/skills/` discovery all active.
- **Node/npm:** Node v22.23.5, npm 10.9.9 (via `npm.cmd` — PowerShell execution policy blocks `npm.ps1`; all agent shell allowlists include `npm.cmd`/`npx.cmd` patterns).
- **Dependencies:** `npm ci --ignore-scripts` — 16 packages; Playwright Chromium 143.0.7499.4 + headless shell + ffmpeg installed.
- **Native skill discovery:** confirmed — `impeccable`, `modern-web-guidance`, `web-design-guidelines` advertised from `.agents/skills/` immediately after the workspace move (before any config existed).
- **Agent discovery + delegation:** confirmed — all seven configured agents hot-loaded; two live delegations completed (qa-reviewer on `opencode-go/claude-haiku-5-5#high`, repo-manager on `opencode-go/glm-5.3-flash#low`), each resolving its pinned model and reasoning variant.
- **Permission enforcement (deny):** confirmed — qa-reviewer's `git push origin main` attempt rejected at the tool level (`permission.rejected`); no workaround attempted; no files modified.
- **Permission enforcement (allow):** confirmed — repo-manager executed `git status`/`git log` read-only git under its allowlist and correctly refused to attempt any production merge.
- **Human approval boundaries:** git add/commit are configured `ask` and surface as interactive approvals; no automatic progression is configured anywhere.
- **Testing infrastructure:** confirmed — `npm test` against the local server: **9 passed, 9 skipped (desktop-only cascade tests on tablet/mobile projects + optional material3 spec), 0 failed, exit 0** on Node v22.23.5 with Chromium 143. Note: `playwright.config.js`'s `webServer` command uses `python3`, which the Windows Store alias intercepts — run the server via the real Python path and set `AUDIT_BASE_URL=http://127.0.0.1:4173` (no config modification needed).

## Phase 1 draft log (2026-12-03)

- **Phase 1 design brief:** written by design-planner to `docs/design/phase-1-brief/BRIEF.md` (Impeccable shape). Open decisions 1–6 presented to the owner; **approval boundary #2 active — no Phase 2 work begun**. This is a draft commit presented for owner approval, not a phase approval.
## Phase 1 amendment log (2026-12-03)

- **Decision (2026-12-03, owner-directed): Projects chapter is a forward-looking, extensible platform — not a predominantly retrospective employment collection.**
  - The Sustainable Investments Navigator is retained as verified historical professional evidence (Experience chapter, a historical case study, or a secondary previous-work collection) and is **no longer the permanent Projects flagship**; no ongoing involvement implied. This supersedes MASTER-DIRECTIVE.md §14.4's "dominant flagship project" framing, per source hierarchy §2.4 item 1 (explicit current user decision). The directive file remains the verbatim retained reference and is not edited.
  - Revised chapter distinction: **Experience** = employment history and previous contributions; **Projects** = current capabilities, independent initiatives, intellectual development, future direction; **Resources** = external references and selected educational material; publications/research may appear in Projects or Resources by purpose, avoiding duplication.
  - Gallery requirements: extensible, modular, bento-inspired; supports categories, changing features, variable proportions, completed + in-progress work, interactive apps, external links, downloadable artifacts, publications, case studies, historical work; curated initial selection with a secondary experience for additional work; no fixed project count or identical cards. Never invent descriptions, release dates, results, links, screenshots, or completion statuses — the listed future projects (Onalli, financial models, web applications, analytical tools, research/publications, a potential public THE BRIEF, other initiatives) are **scope examples only, not confirmations**.
  - Approval status: BRIEF.md revised accordingly (status "DRAFT — pending owner approval (revised)"); the revised project strategy is presented to the owner for confirmation; approval boundary #2 remains active.
  - Dependencies: BRIEF.md project-strategy sections; downstream phases 2–11 once approved. Limitations: none of the listed future projects is confirmed as real or complete; directive §14.4 text unchanged (precedence applied at decision level, not by editing the reference).
- **Phase 1 register note updated:** "Revised project strategy amendment applied to BRIEF.md; awaiting owner confirmation."

## Phase 1 draft log (2026-12-03)

- **Decision (2026-12-03): design-planner shell allowlist strengthened with read-only git.** `git status/diff/log/show` added to `.opencode/agents/design-planner.md` for original-artistic-authority inspection (commit `489b79dc`). Additive only — no existing permission was removed or weakened. Status: recorded by repo-manager; owner approval pending for the commit itself.

## Phase 1 acceptance log (2026-12-03)

- **Boundary #2 CLOSED:** the amended design brief and revised forward-looking project strategy are **APPROVED** by the owner (2026-12-03). Confirmed: Projects is a living collection of independently developed work; the Sustainable Investments Navigator remains verified historical professional evidence (not the permanent Projects flagship); Experience / Projects / Resources retain distinct purposes; the project gallery must be extensible and accommodate future work without a complete redesign.
- **Open decisions resolved by the owner (2026-12-03):**
  1. **Rendering method:** remain technology-agnostic; compare layered artwork, pre-rendered stages, real-time rendering and hybrids in Phase 6, prioritizing artistic fidelity, performance, accessibility and maintainability. **No rendering architecture is approved now.**
  2. **DESIGN.md:** preserve the existing canonical DESIGN.md until revised high-fidelity compositions are approved; keep new approved decisions in phase artifacts and this register.
  3. **PRODUCT.md:** the Design Planner is authorized to prepare it from the approved brief and existing factual sources; **no invented professional information; no reopened positioning.**
  4. **First-paint color:** preserve the original blue-violet atmospheric identity; exact brightness / contrast / environmental treatment decided in Phase 5.
  5. **Apricot:** optional secondary accent; **not forced.**
  6. **Portrait:** placeholder until an actual photograph is supplied; **no invented likeness.**
- **Deferred tooling:** pinned Impeccable 4.9.2 is retained; version update and doctor pass are deferred; **no Ripplix Pro purchase; no paid Swishy account** (Phase 0 decisions 6 and 8 reaffirmed).
- **Config note (dated 2026-12-03):** design-planner gained edit access to `PRODUCT.md` at the repo root (owner-authorized for Impeccable init) and its `steps` budget rose from 12 to 20 for Phase 2 extraction waves — **additive only**; no permission removed or weakened.
- **Dependencies:** BRIEF.md (approved); PRODUCT.md (Phase 2 preparation); Phases 2–11 unchanged in sequencing. **Limitations:** boundary #2 approval does not imply approval of any later boundary; rendering, color treatment, portrait and paid-tooling decisions remain open per the resolutions above.

## Phase 2 progress log (2026-12-03)

- **Wave 1 reference extraction complete:** DCVC, Chemistry, Stripe, Circle.com — per-file specs under `docs/design/phase-2-research/references/` (`dcvc.md`, `chemistry.md`, `stripe.md`, `circle.md`) plus `wave-1-summary.md`. Produced by the economical extraction tier (`opencode-go/glm-5.3-flash#high`) per the owner's instruction.
- **Rendered screenshots/filmstrips: deferred.** Extraction agents have no rendering tools; the orchestrator is arranging evidence capture separately.
- **PRODUCT.md created** at the repository root via the Impeccable init workflow (owner-authorized, sourced only from the approved brief and existing factual content).
- **Config note:** repo-manager's read-only shell allowlist gained `git fetch` / `git ls-remote` (additive, owner-approved pattern for push verification). No permission removed or weakened.
- **Dependencies:** Phase 1 acceptance log (above); extraction wave authorization. **Limitations:** reference synthesis (approval boundary #3) remains pending; Wave 1 acceptance does not imply approval of later waves.

## Phase 2 research completion (2026-12-03)

- **All seven references extracted:** 5 complete, 2 partial — New Ventures IX2 durations and Alethia compiled scroll offsets are unverified and disclosed as such. Reference files under `docs/design/phase-2-research/references/` (`dcvc.md`, `chemistry.md`, `stripe.md`, `circle.md`, `new-ventures.md`, `microdose-studio.md`, `alethia.md`) plus `wave-1-summary.md` and `wave-2-summary.md`.
- **Rendered evidence captured:** 54 JPEGs, 4.4 MB total — all seven references captured on desktop and mobile; filmstrips + scroll frames for Chemistry, Stripe, New Ventures, and Alethia; zero capture failures. Produced by the disposable research script `docs/design/phase-2-research/tools/capture-references.cjs` (screenshots under `docs/design/phase-2-research/screenshots/`).
- **Synthesis and owner report produced:** `SYNTHESIS.md` (comparative synthesis) and `REPORT.md` (owner report) generated on the strong tier (`opencode-go/glm-5.3#high`) per the owner's model allocation.
- **DISCLOSED LIMITATION:** no vision-capable model is available in the current chain (the orchestrator model also lacks image input). Visual-character claims in the research are therefore code-grounded interpretation, with the rendered captures attached as evidence for owner review or future vision-capable review. Boundary #3 (reference research synthesis) is presented with this limitation explicitly stated.
- **Dependencies:** Phase 1 acceptance log; Wave 1 progress log (above). **Limitations:** the two partial references as disclosed; no vision-based verification of visual claims. Approval boundary #3 remains **pending owner approval** — approval of this presentation does not imply approval of any later boundary.
- **Phase-state register updated:** Phase 2 row → "Research complete — presented for owner approval (boundary #3)".

## Phase 3 wireframes complete (2026-12-05)

- **Boundary #3 CLOSED:** Phase 2 reference research synthesis **APPROVED** by the owner (2026-12-05). Approval of boundary #3 does not imply approval of any later boundary.
- **Phase 3 wireframes produced by the design-planner (both waves):** 18 chapter alternatives (3 per chapter) plus a shared navigation proposal (3 states), delivered as grayscale browser-viewable HTML boards — `docs/design/phase-3-wireframes/wireframes-a.html`, `wireframes-b.html` — with `docs/design/phase-3-wireframes/WIREFRAMES.md` spec (conventions, per-alternative tables, 12 open decisions, comparative guidance).
- **Constraints honored:** real content lengths only; no color, artwork, or production animation; future Projects slots clearly labeled as placeholders.
- **Status:** draft commit presented for owner structural selection — approval boundary #4 active; no Phase 4 work begun.
- **Dependencies:** Phase 2 research synthesis (approved). **Limitations:** structural selection at boundary #4 does not imply approval of motion (boundary #5), color/typography, artwork, or any later phase.
- **Phase-state register updated:** Phase 2 row → APPROVED (boundary #3 closed, 2026-12-05); Phase 3 row → "Draft complete — presented for owner structural selection (boundary #4)".


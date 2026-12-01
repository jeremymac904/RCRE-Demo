# RCRE platform handoff for a new chat

**Prepared:** 2026-12-01
**Purpose:** Give a new Codex/chat session a reliable starting point for continuing work on the existing RCRE platform. This is a handoff, not a production-readiness approval.

## Start here

Continue in the existing repository:

- GitHub: `https://github.com/jeremymac904/RCRE-Demo`
- Canonical application: `apps/rcre-demo`
- Current production-readiness branch: `work/rcre-production-readiness`
- Production-readiness implementation head before this handoff document: `c5c14cf95e0b335e61d880b05cc9baf5ddf0c775`
- Production-readiness PR: `https://github.com/jeremymac904/RCRE-Demo/pull/2`

Do not create another RCRE application. Before editing, read `CLAUDE.md`, `GOVERNANCE.md`, `CODEX_RCRE_COMPLETE_BUILD_MANDATE.md`, the current production gap ledger, and this handoff. Then fetch current GitHub state; this handoff is dated and can become stale.

The expected LegendsOS path, `/Volumes/LegendsOS/Jeremy's_2026_Master_Build_Folder/RCRE`, was not mounted in this session (`/Volumes/LegendsOS` was absent). Work therefore continued from the explicitly authorized temporary GitHub checkout. Its absolute path is session-specific and deliberately omitted from this public repository document. GitHub is durable. At the start of this handoff, the clone’s 1,232 files matched the remote production-readiness branch and the checkout was synchronized. The only content added after implementation head `c5c14cf` is this handoff document; the commits after that head are documentation-only.

## GitHub and deployment state

At verification time, before the handoff-only commit:

| Item | Verified state |
|---|---|
| `main` | `8f049cd28c45ed4bc92768f18f2999db2cb8be82` (`docs: add direct IDX feed plan`) |
| Production-readiness branch | `c5c14cf95e0b335e61d880b05cc9baf5ddf0c775` before this handoff commit |
| PR #2 | Open, draft, unmerged, and GitHub reports it non-mergeable |
| PR base | `main`; PR metadata still showed the original base SHA `3138c12b3408fe6f09b30e54152f16523411ff1d` |
| Branch relationship | Common ancestor `3138c12b3408fe6f09b30e54152f16523411ff1d`; `main` has 8 unique commits and the readiness branch has 63 unique commits |
| PR size | 394 files changed at last GitHub metadata read; this is a large integration with conflicts/regressions to review, not a safe blind merge |
| Current production Netlify site | `https://rcre-demo.netlify.app` |
| Latest production deploy observed | Ready on `main` at `8f049cd28c45ed4bc92768f18f2999db2cb8be82`, deploy `6b00dcf19a8ca4a5e69cbbdc`, published 2026-11-20 |

The readiness branch contains broad production hardening, durable service work and migrations. `main` continued advancing with the approved homepage and agent-website showcase, plus a direct IDX feed plan. A previous comparison showed the readiness branch can remove retained root Vite/public showcase files if merged wholesale. Preserve current `main` work and integrate selectively unless a new, reviewed merge plan resolves that risk. The user’s MLS instruction remains: the MLS foundation is complete and parked until approved provider credentials and compliance documents arrive.

The last explicit Netlify lookup for readiness branch commit `c5c14cf` found a failed deploy-preview on 2026-10-01. The latest production deployment on `main` is ready; that does not prove the readiness branch preview works or that production workflows are live. No deployment or Netlify setting was changed for this handoff.

## What is in the production-readiness branch

The candidate work is in the same Next.js app, primarily under `apps/rcre-demo`, with API routes, server-side services, PostgreSQL migrations, tests, and operational docs. The branch includes work across:

- production fail-closed authentication, Google OIDC routes, revocable sessions and invitation workflow boundaries;
- PostgreSQL repository and durable records, scoped access, migrations 0001–0027, and a documented local Compose stack;
- private storage interfaces and local/hosted adapters;
- CRM query/workspace services, public and agent-site lead intake, attribution, notifications and outbox;
- canonical agent profiles, onboarding, public directory projection and agent-site lifecycle;
- free-only web AI boundary, durable AI/knowledge services and knowledge retrieval;
- per-user Google Workspace routes and OAuth boundary;
- transaction, training, community, marketing, recruiting, brand-resource and reporting persistence work;
- system health, structured logging and deployment configuration checks.

Treat implementation claims as local code/test evidence only. The latest ledger says the reviewed code-side P1 queue is at zero, with 20 external activation or live-operational-proof gates open and P1-06 closed locally. Production is **NO GO**. The ledger explicitly does not claim that hosted PostgreSQL/RLS, backup/restore, live Google, email, OpenRouter inference, or browser QA has been verified.

Desktop/Hermes: this web repo contains a shared provider contract, not a desktop binary/runtime. Do not build a disconnected second desktop app or copy credentials from another application. The exact external source requirement is in the activation packet.

MLS: migration `0004_mls_property_search.sql` and the property-search foundation belong to the existing product. Do not apply an unapplied migration to a production database, invent provider compliance text, scrape member portals, or activate an MLS without approvals.

## Verification evidence and limits

The PR #2 body at head `c5c14cf` records:

- unit tests: **1,027 passed, 2 skipped across 129 files**; the skipped tests require PostgreSQL integration URLs;
- TypeScript passed;
- ESLint with `--quiet` passed with zero errors;
- production build passed with existing nonfatal image/hook warnings;
- `git diff --check` passed;
- a fresh independent review of Managing Broker scope, invitations, dynamic agent-site leads and duplicate-contact ownership found no P0/P1 in those reviewed paths.

Not verified: PostgreSQL execution of migrations/RLS, tenant isolation, concurrency, or restore; hosted storage; real OIDC or provider requests; current rendered browser/accessibility QA. The production build is local and is not a live production acceptance test. Re-run the relevant checks after any changes and attach evidence to the PR.

## Exact project documents

Read these from the branch before touching related code:

- `CLAUDE.md` and `GOVERNANCE.md` — project authority, preservation and boundaries;
- `CODEX_RCRE_COMPLETE_BUILD_MANDATE.md` — original full product definition;
- `08-mvp/production-readiness/PRODUCTION_GAP_LEDGER.md` — dated snapshots; the final 2026-10-01 section supersedes earlier counts;
- `08-mvp/production-readiness/EXTERNAL_ACTIVATION_PACKET.md` — grouped dependencies and exact environment-value names, without secret values;
- `08-mvp/LOCAL-OPERATIONS.md` — local app, backup and run commands (historical local-SQLite procedures must not be mistaken for hosted Postgres evidence);
- `apps/rcre-demo/README.md` and `apps/rcre-demo/infra/postgres/README.md` — app and local database instructions;
- `08-mvp/LOCAL-REVIEW-HANDOFF.md` and `08-mvp/ecosystem-handoff/` — older product/local-demo context. Their counts, URLs, personas and claims are dated snapshots, not current production status.

The latest ledger snapshot in this branch is more authoritative than older sections inside the same ledger. In particular, use the final counts/evidence instead of the opening audit’s original P0/P1 counts.

## Google Drive findings

Google Drive was available read-only through the connected Drive tools. Targeted searches found these RCRE-related or adjacent items:

- `RCRE-Acceptance-2026-10-23.md` — dated local acceptance receipt, with October 23 browser/build evidence and limitations;
- `RCRE-Delivery-and-AI-Activation-2026-10-23.md` — local AI activation boundary, deterministic/local-model notes, and external activation distinctions;
- an October 23 evidence folder containing those documents, public homepage/mobile screenshots, a deterministic assistant screenshot, and setup/walkthrough videos and captions;
- `mac-mini-readiness-audit.md` — dated October 9 hardware/runtime audit. It is not an RCRE application repository; its desktop-source search was explicitly limited and should not be treated as proof that no source exists elsewhere;
- `MISSING_OR_BLOCKED_ASSETS.md` — dated September 29 and focused mainly on mortgage-team meeting/training recordings and archive review, not a current RCRE app asset manifest;
- `AI for Real Estate Agents - library index` — a separate training-library spreadsheet updated November 25. Its content was not inspected in this handoff.

Search Google Drive by the exact titles above from a connected, authorized Drive session. The files are private; their contents and IDs are intentionally not copied into this GitHub document. No Drive files were modified, downloaded, or moved. The GitHub repository and its current branch remain the application source of truth. Drive screenshots and October reports are historical evidence, not current browser QA or current code.

## Safety and product rules to preserve

- Keep OpenRouter web/portal AI pinned to exactly `openrouter/free`. **Never use a paid model, paid fallback, `openrouter/auto`, online model variant, or paid search. If free inference fails, fail; do not switch models.**
- Do not expose API keys, passwords, OAuth tokens, cookies or customer data in source, logs, prompts, tests or reports.
- Do not enable Follow Up Boss writes or register production webhooks. Keep its read-only enforcement.
- Do not send real email/SMS, alter a real calendar, publish content, launch ads, or perform production database writes/migrations without explicit current authorization.
- MLS remains parked. No fake listings or invented attribution/disclaimer language.
- Permanent project rule: no public-facing labels/disclosures describing content as AI-created, edited, enhanced, or generated. Keep legitimate feature names such as RCRE AI.
- Preserve canonical people and roles. Julio and Taquilla remain canonical leadership identities; Margie remains publicly a REALTOR and internally a Transaction Coordinator. Do not replace real public agents with synthetic identities.
- Keep synthetic demo records clearly internal and never report synthetic metrics as real brokerage performance.

## Exact activation and verification packet

Do not ask Jeremy for anything that can still be built or tested locally. If work reaches an exact live activation step, use `EXTERNAL_ACTIVATION_PACKET.md`; it groups the outstanding needs:

1. Hosted Postgres/Supabase project, least-privilege database connection, private object storage and malware-scan service details.
2. Google Sign In OAuth client and exact redirect configuration.
3. Server-side OpenRouter key for `openrouter/free` only.
4. Production email provider, verified sender/domain, worker secrets and scheduler.
5. Optional per-user Google Workspace OAuth scopes and encryption key, separate from sign-in.
6. Optional approved error-monitoring service/configuration.
7. Broker-approved Alabama/Florida procedures, forms and required brokerage/compliance wording.
8. Authorized source repository/branch for an existing desktop runtime, if desktop is in scope.

The file has exact variable names, where to obtain/configure them, cost notes and feature/launch impacts. Never put actual values in this handoff or in GitHub.

## Suggested next-session opening

1. Fetch GitHub and verify current `main`, readiness branch, PR #2, Netlify deployment and working-tree state. Do not assume the hashes in this dated file remain current.
2. Read the project instructions and latest ledger/activation packet.
3. Ask Jeremy which specific production-readiness workflows he wants integrated next if the goal is not already stated in that chat. Keep the existing app and current `main` experience intact.
4. Reconcile PR #2 against current `main` before cherry-picking or merging; preserve the approved public image wall/showcase and current root application files.
5. Make changes on a clear branch, run focused/full tests, typecheck, lint and production build, inspect rendered UI when the authorized browser tool is available, then push and verify the remote SHA.

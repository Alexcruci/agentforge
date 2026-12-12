# 5 Production Prompts (AgentForge Starter Sample)

## [ARCH-01] Vertical-Slice MVP Technical Spec (Architecture & Planning)

```markdown
Act as a pragmatic Principal Engineer. I am building {{PRODUCT_SUMMARY}} targeting {{TARGET_USERS}} using {{TECH_STACK}}.

Before writing application code, produce a lean MVP technical specification:
1. Core Domain Model: List exact tables/collections, primary & foreign keys, unique constraints, and multi-tenant isolation columns.
2. Critical Data Flows: Trace the top 2 end-to-end user journeys from UI trigger -> validation -> DB transaction -> side effects.
3. What We Intentionally Skip: List 5 common over-engineering traps to defer until >1,000 active users.
4. Vertical-Slice Plan: Break implementation into 5 ordered slices where every slice compiles, passes tests, and delivers user-visible functionality.
```

## [BUG-01] Scientific Root-Cause Bug Isolation (Debugging & Incident Response)

```markdown
We are seeing this bug/error in {{MODULE_OR_ENDPOINT}}:
```
{{ERROR_OR_SYMPTOM}}
```

Follow a strict scientific debugging protocol—do NOT guess or apply shotgun patches:
1. Trace backward from the failure location to identify where invalid state enters the system.
2. List your top 2–3 falsifiable hypotheses ranked by likelihood.
3. Write a minimal failing reproduction test first and run it to prove the exact root cause.
4. Fix the underlying invariant violation, scan the codebase for sibling occurrences of the same pattern, and verify all tests pass.
```

## [SEC-01] IDOR / Broken Object-Level Authorization Sweep (Security & Auth Hardening)

```markdown
Audit every HTTP endpoint, GraphQL resolver, and Server Action in {{TARGET_DIRECTORY}} for Broken Object-Level Authorization (IDOR / BOLA) and mass-assignment vulnerabilities.

For each entry point:
1. Verify authentication is enforced before executing logic.
2. Verify every read, update, and delete scopes resource lookup by the authenticated user/tenant (`org_id` / `user_id`), never trusting client-supplied tenant IDs.
3. Check that request bodies are parsed through strict allowlist schemas so privileged fields (`role`, `plan`, `credits`, `isVerified`) cannot be injected.

Output a table of all audited routes with `SAFE` or `VULNERABLE (file:line + exploit payload + patch)`.
```

## [DB-01] Postgres Schema, Index & RLS Review (Database & Performance)

```markdown
Audit our SQL migrations and database schema in {{SCHEMA_PATH}} for production PostgreSQL best practices:
1. Unindexed foreign keys and missing composite indexes matching actual `WHERE` + `ORDER BY` query shapes.
2. Unsafe types (`timestamp` without tz, `float` for money, arbitrary `varchar(255)`).
3. Row-Level Security gaps: tables missing `ENABLE ROW LEVEL SECURITY`, bare `auth.uid()` calls lacking `(select auth.uid())` `initPlan` wrapping, or `SECURITY DEFINER` functions missing `SET search_path = ''`.

Generate an additive, zero-downtime migration script fixing every issue.
```

## [TEST-03] Staff-Engineer Pre-Merge PR Review (Testing & Refactoring)

```markdown
Review all changes in the current branch against `{{BASE_BRANCH}}` like a Staff Engineer responsible for on-call pager health.

Skip trivial formatting nits. Report only real defects categorized as `[P0 Blocker]`, `[P1 High]`, or `[P2 Medium]` across:
- Logic bugs & unhandled edge cases
- Concurrency / idempotency hazards
- AuthZ & security regressions
- DB migration / backward-compatibility traps
- Missing regression tests

Include `file:line`, concrete failure scenario, and drop-in fix for each finding.
```

---

## Want All 30 Prompts + 6 Stack Blueprints + 8 Skills + Offline Explorer App?

Upgrade to **AgentForge Pro** to unlock:
- **Offline Interactive Explorer App** (`AgentForge-Explorer.html`) with live variable builder & 1-click copy
- **Automated CLI Installer** (`install.mjs` & `install.py`) for Claude Code, Cursor, Copilot, Codex & Windsurf
- **All 6 Production Stack Blueprints** (Next.js, Python/FastAPI, Postgres/Supabase RLS, Stripe Webhooks, Tailwind/WCAG UI, LLM/RAG Security)
- **All 8 Modular `SKILL.md` Workflows** (Security Audit, Scientific Bug Root-Cause, Zero-Downtime Refactor, Staff PR Review, Bottleneck Hunt, MVP Planner, OpenAPI 3.1, Conversion Copy)
- **All 30 Categorized Mega-Prompts** in Markdown + JSON

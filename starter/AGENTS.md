# AGENTS.md — Production Engineering Contract

## Project Commands (Customize for Repository)
- **Install:** `npm install`
- **Dev:** `npm run dev`
- **Typecheck:** `npm run typecheck`
- **Lint:** `npm run lint`
- **Test:** `npm test`
- **Build:** `npm run build`

---

## 1. Execution Protocol (Plan -> Implement -> Verify)

1. **Read Before Writing:** Never modify a file you have not read in the current session. Inspect existing conventions, imports, types, and neighboring modules before introducing new patterns.
2. **Plan Non-Trivial Changes:** If a task touches 3+ files, alters data schemas, changes authentication/authorization, or modifies public API contracts, outline a concise implementation plan and list edge cases before editing code.
3. **Minimal Blast Radius:** Solve the requested problem cleanly without drive-by reformatting, unsolicited dependency upgrades, or renaming unrelated symbols.
4. **Self-Verification Gate:** A task is NOT complete until typechecking, linting, and relevant unit/integration tests pass. Fix regressions you introduce rather than disabling checks or adding `@ts-ignore` / `# type: ignore` / `eslint-disable`.

---

## 2. Architecture & Code Quality Invariants

- **Single Source of Truth:** Derive types from schemas (e.g., Zod, Pydantic, OpenAPI, or database types) instead of duplicating interfaces manually across client and server.
- **Explicit Error Handling:** Never swallow exceptions with empty `catch {}` or bare `except: pass`. Return typed results or structured error responses with actionable context and safe user-facing messages.
- **Boundary Validation:** Validate and sanitize all untrusted inputs at the edge (HTTP params, JSON bodies, webhooks, CLI args, environment variables, third-party API payloads, and LLM outputs).
- **Deterministic State & Concurrency:** Guard multi-step mutations with database transactions, idempotency keys, or optimistic concurrency checks. Assume network requests and webhooks can arrive twice or out of order.
- **Small, Composable Modules:** Keep functions focused on one responsibility. Extract pure business logic away from HTTP handlers, UI components, and ORM glue so it can be unit-tested without heavy mocking.

---

## 3. Security Non-Negotiables

- **Secrets Hygiene:** Never hardcode API keys, tokens, signing secrets, or credentials in source files, tests, fixtures, or logs. Fail fast on startup if required environment variables are missing.
- **Authorization on Every Mutation & Read:** Authentication ("who are you?") is not authorization ("do you own this resource?"). Scope every database query and mutation by the authenticated principal/tenant ID (`WHERE org_id = $1` or database RLS).
- **Injection & SSRF Prevention:** Always use parameterized queries / prepared statements. Never interpolate user input into shell commands, SQL strings, `eval`, raw HTML (`dangerouslySetInnerHTML`), or server-side outbound URLs without strict allowlisting.
- **Safe Logging:** Redact PII, passwords, bearer tokens, session cookies, and payment details from logs and error telemetry.

---

## 4. Git & Dependency Discipline

- **No Destructive Git Commands:** Never run `git reset --hard`, `git clean -fd`, or force-push unless explicitly instructed by the user. Preserve uncommitted user changes in the working tree.
- **Dependency Restraint:** Prefer standard library and packages already present in the lockfile. Before adding a new third-party dependency, verify it is actively maintained, lightweight, and justified over a 20-line local utility.
- **Database Migrations:** Never edit already-applied migration files. Always generate forward-compatible additive migrations and document rollback steps for schema changes.

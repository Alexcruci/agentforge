---
name: pre-ship-security-audit
description: Conducts an evidence-backed pre-deployment security audit covering authentication, resource authorization (IDOR/BOLA), injection vectors, secrets exposure, webhook signatures, and security headers. Use before launching to production, merging high-risk PRs, or auditing existing repositories.
---

# Pre-Ship Production Security Audit Skill

Run this structured audit systematically against the codebase. Never guess—cite exact file paths and line numbers for every finding, and categorize each issue by severity (`CRITICAL`, `HIGH`, `MEDIUM`, `LOW`).

## Phase 1: Attack Surface Inventory
1. Map all external entry points:
   - HTTP routes, GraphQL resolvers, WebSocket handlers, Next.js Server Actions (`'use server'`), webhooks, and CLI/cron entry points.
   - Exposed database schemas (e.g., Supabase PostgREST `public` tables) and public object-storage buckets.
2. Identify the authentication mechanism (JWT, session cookies, API keys, OAuth) and where tenant/user identity is resolved.

## Phase 2: High-Severity Vulnerability Sweep

### 1. Broken Object Level Authorization (IDOR / BOLA)
- For EVERY route or server action accepting an entity ID (`id`, `projectId`, `orgId`, `invoiceId`):
  - Verify the query scopes ownership to the authenticated session (`WHERE id = $1 AND org_id = $2` or verified RLS), NOT just checking "is the user logged in?".
  - Check for mass-assignment flaws where request JSON spreads directly into ORM updates (`role`, `plan`, `isAdmin`, `orgId`, `credits`).

### 2. Secrets & Credential Leakage
- Scan for hardcoded tokens, private keys, webhook secrets, or connection strings in source files, tests, `.env.example`, Dockerfiles, and GitHub Actions workflows.
- In frontend/fullstack frameworks, confirm no server secrets are imported into client bundles or exposed via `NEXT_PUBLIC_*` / `VITE_*` prefixes.

### 3. Injection, XSS & SSRF
- **SQL/Command Injection:** Flag raw string interpolation in SQL (`sql.raw`, `f"SELECT ... {var}"`), `child_process.exec`, `subprocess.Popen(..., shell=True)`, or `eval()`.
- **XSS & Open Redirects:** Flag unsanitized `dangerouslySetInnerHTML` / `v-html`, `javascript:` URLs in user-controlled `href` attributes, and post-login `redirectTo` params that allow external domains.
- **SSRF:** Flag server-side `fetch`/`httpx` calls taking user-supplied URLs without scheme (`https:`) and private-IP CIDR (`127.0.0.0/8`, `10.0.0.0/8`, `169.254.169.254` IMDS) blocks.

### 4. Billing, Webhooks & Rate Limiting
- Verify webhook endpoints validate cryptographic HMAC signatures against the **raw request bytes** and enforce event-ID idempotency.
- Confirm auth endpoints (login, OTP, password reset) and costly endpoints (LLM calls, file uploads, exports) enforce per-IP and per-user rate limits.

## Phase 3: Output Format
Produce a structured report containing:
1. **Executive Verdict:** `SHIP` / `SHIP WITH FIXES` / `BLOCK LAUNCH`.
2. **Findings Table:** Severity, Category, `file:line`, Exploit Scenario, and Concrete Code Patch.
3. **Hardening Checklist:** Any missing HTTP headers (CSP, HSTS, `X-Content-Type-Options`), cookie flags (`HttpOnly`, `Secure`, `SameSite`), or CORS misconfigurations (`Access-Control-Allow-Origin: *` with credentials).

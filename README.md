# AgentForge — Production Rules, `SKILL.md` Workflows & Guardrails for AI Coding Agents

![AgentForge Banner](./assets/agentforge-pro-cover.jpg)

> **Stop AI coding agents from breaking production, leaking tenant data, or slapping `@ts-ignore` over root causes.**
> Drop-in `AGENTS.md`, `CLAUDE.md`, `.cursor/rules/*.mdc`, `.github/copilot-instructions.md`, and modular `SKILL.md` playbooks for **Claude Code, Cursor, GitHub Copilot, Windsurf, OpenAI Codex, and Antigravity**.

[**Live Interactive Demo & Docs**](https://alexcruci.github.io/agentforge/) • [**Get AgentForge Pro ($29)**](https://buy.polar.sh/polar_cl_J9G4Y3s9zUFcWXm7F5FcOEH1kPdlmESWGLDEF3on0qf) • [**Individual MCP Skills on Agensi**](https://www.agensi.io/r/AGENTFORGE?to=/creators/agentforge&utm_source=github) • [**Gumroad / PayPal**](https://7423742889303.gumroad.com/l/agentforge-pro)

---

## 10-Second Quickstart (Free Open-Core Starter)

Install the **Open-Core Starter Kit** (`AGENTS.md`, Next.js App Router `.mdc` Cursor rule, and the Pre-Ship OWASP/IDOR Security Audit `SKILL.md`) into any repository with one command—zero dependencies required:

```bash
npx github:Alexcruci/agentforge .
```

What gets installed:
- `AGENTS.md` — Universal root engineering contract (Plan -> Test -> Verify gates, boundary validation, security invariants, git safety)
- `.cursor/rules/01-nextjs-app-router.mdc` — Glob-scoped (`**/*.{ts,tsx}`) Next.js App Router, RSC & hardened Server Action rules
- `.claude/skills/pre-ship-security-audit/SKILL.md` & `.agents/skills/pre-ship-security-audit/SKILL.md` — On-demand OWASP, IDOR/BOLA, secrets & SSRF security audit skill
- Plus [`starter/5-Essential-Prompts.md`](./starter/5-Essential-Prompts.md) for MVP architecture, scientific debugging, Postgres RLS, and Staff PR reviews

---

## Open-Core Starter (Free) vs. AgentForge Pro ($29)

| Included Asset | Open-Core Starter (`npx`) | [**AgentForge Pro ($29)**](https://buy.polar.sh/polar_cl_J9G4Y3s9zUFcWXm7F5FcOEH1kPdlmESWGLDEF3on0qf) |
| :--- | :---: | :---: |
| Universal `AGENTS.md` Contract | Yes | **Yes + `CLAUDE.md`, Cursor `.mdc` Core & Copilot Instructions** |
| Production Stack Blueprints | 1 (Next.js App Router) | **All 6** (Next.js, Python FastAPI Async, Postgres/Supabase RLS, Stripe Webhooks, Tailwind WCAG AA, LLM/RAG Security) |
| Modular `SKILL.md` Playbooks | 1 (Security Audit) | **All 8** (Security Audit, Scientific Bug Root-Cause, Zero-Downtime Refactor, Staff PR Review, Perf Bottleneck Hunt, MVP Planner, OpenAPI 3.1, Conversion Copy) |
| Categorized Mega-Prompts | 5 Prompts | **All 30 Prompts** (`PROMPT-PLAYBOOK.md` + `prompts.json`) |
| Offline Interactive Browser App | — | **`AgentForge-Explorer.html`** (Search all 48 assets, live `{{VARIABLE}}` builder, 1-click copy) |
| Multi-Stack CLI Composer | Starter only | **`install.mjs` & `install.py`** (`--target all --stacks nextjs,postgres,stripe`) |
| License | MIT (Starter files) | **Commercial Individual & Team Repository License** |

- **Primary Checkout (Card / Apple Pay / Google Pay):** [**Get AgentForge Pro — $29 on Polar**](https://buy.polar.sh/polar_cl_J9G4Y3s9zUFcWXm7F5FcOEH1kPdlmESWGLDEF3on0qf)
- **Growth, GEO-SEO, B2B Leads, CRO & Cloud FinOps 5-Skill Bundle ($19 — Save 62%):** [**Get the Growth & FinOps Bundle on Agensi**](https://www.agensi.io/r/AGENTFORGE?to=/bundles/revenue-seo-b2b-leads-and-cloud-finops-bundle&utm_source=github)
- **15 Individual MCP Skills (2 Free + $7.99 Launch Deals):** [**Browse All 15 Live AgentForge Skills on Agensi.io**](https://www.agensi.io/r/AGENTFORGE?to=/creators/agentforge&utm_source=github)
- **Alternative Checkout (PayPal / Gumroad):** [**Buy AgentForge Pro on Gumroad**](https://7423742889303.gumroad.com/l/agentforge-pro)

---

## Production Engineering Guides

Deep-dive technical references for configuring AI coding assistants on modern stacks:

1. [**Next.js App Router Cursor Rules (`.mdc`) & `CLAUDE.md` Guide**](https://alexcruci.github.io/agentforge/guides/nextjs-app-router-cursor-rules.html)
2. [**Supabase & PostgreSQL RLS Rules (`(select auth.uid())` 100x `initPlan` Speedup)**](https://alexcruci.github.io/agentforge/guides/supabase-postgres-rls-ai-coding-rules.html)
3. [**Python FastAPI & Async SQLAlchemy 2.0 `CLAUDE.md` Blueprint**](https://alexcruci.github.io/agentforge/guides/python-fastapi-async-claude-md.html)
4. [**Stripe Billing & Idempotent Webhook Guardrails for AI Agents**](https://alexcruci.github.io/agentforge/guides/stripe-webhook-idempotency-agent-rules.html)
5. [**Automated OWASP & IDOR Pre-Ship Security Audits with `SKILL.md`**](https://alexcruci.github.io/agentforge/guides/claude-code-skill-md-security-audit.html)
6. [**`AGENTS.md` vs `CLAUDE.md` vs `.cursor/rules` (`.mdc`): Multi-Agent Team Setup**](https://alexcruci.github.io/agentforge/guides/agents-md-vs-claude-md-vs-cursor-rules.html)
7. [**GEO & AI Search Guide: Rank in ChatGPT, Perplexity & Google AI Overviews**](https://alexcruci.github.io/agentforge/guides/geo-seo-ai-search-optimization-guide.html)
8. [**B2B Lead Waterfall & 65-Word Cold Email Playbook for AI Agents**](https://alexcruci.github.io/agentforge/guides/b2b-cold-email-lead-enrichment-workflow.html)
9. [**40-Point Shopify, Gumroad & SaaS Product Page CRO Checklist**](https://alexcruci.github.io/agentforge/guides/shopify-gumroad-landing-page-cro-checklist.html)
10. [**How to Cut OpenAI, Anthropic & AWS Cloud Bills by 60% (Prompt Caching & FinOps)**](https://alexcruci.github.io/agentforge/guides/cut-openai-anthropic-aws-cloud-bills-finops.html)

---

## Affiliate Program (35% Commission)

Write a developer newsletter, blog, or YouTube channel? Join the [**AgentForge 35% Affiliate Program on Gumroad**](https://7423742889303.gumroad.com/affiliates) and earn **$10.15 per Pro sale** automatically.

---

## License

The open-core files inside [`starter/`](./starter/) are released under the [MIT License](./LICENSE). The full **AgentForge Pro** bundle carries a [Commercial Individual & Team Repository License](https://alexcruci.github.io/agentforge/legal.html#terms).

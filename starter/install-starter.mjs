#!/usr/bin/env node
/**
 * AgentForge Starter — 1-Command Open-Core Installer
 * Usage: npx github:Alexcruci/agentforge [target-directory]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const STARTER_DIR = path.dirname(__filename);

const args = process.argv.slice(2);
const force = args.includes('--force');
const targetArg = args.find((a) => !a.startsWith('-')) || '.';
const destRoot = path.resolve(process.cwd(), targetArg);

function copySafe(relSrc, relDest) {
  const src = path.join(STARTER_DIR, relSrc);
  const dest = path.join(destRoot, relDest);
  if (fs.existsSync(dest) && !force) {
    console.log(`  [SKIP] ${relDest} (already exists — pass --force to overwrite)`);
    return;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  console.log(`  [OK]   Installed ${relDest}`);
}

console.log('\n========================================================');
console.log(' AgentForge Starter (Open-Core Edition)');
console.log('========================================================');
console.log(`Target repository: ${destRoot}\n`);

copySafe('AGENTS.md', 'AGENTS.md');
copySafe('cursor-rules/01-nextjs-app-router.mdc', '.cursor/rules/01-nextjs-app-router.mdc');
copySafe('skills/pre-ship-security-audit/SKILL.md', '.claude/skills/pre-ship-security-audit/SKILL.md');
copySafe('skills/pre-ship-security-audit/SKILL.md', '.agents/skills/pre-ship-security-audit/SKILL.md');

console.log('\nStarter guardrails installed!');
console.log('--------------------------------------------------------');
console.log('Want all 6 Stack Blueprints (Postgres RLS, FastAPI, Stripe');
console.log('Webhooks, Tailwind WCAG, LLM/RAG), all 8 SKILL.md workflows,');
console.log('30 mega-prompts, and the Offline Interactive HTML Explorer?');
console.log('  -> Upgrade to AgentForge Pro ($29): https://alexcruci.github.io/agentforge/');
console.log('========================================================\n');

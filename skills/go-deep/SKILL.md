---
description: "Builds a 3-tier doc system (AGENTS.md, orientation maps, domain & UC skills) for any codebase. Use when onboarding a project to Amp or auditing/updating existing docs after the project evolves."
---

Create a 3-tier layered documentation system from scratch. The goal is to keep context concise and well-organized while ensuring the AI agent has all necessary information.

## Information Gathering Process

**Phase 1: Code Discovery**
Analyze the existing codebase to understand what's already there:
- Scan the directory structure to identify main folders and organization
- Read key configuration files (package.json, requirements.txt, etc.) to identify tech stack
- Look for existing documentation (README, docs folders, inline comments)
- Identify main code patterns, components, and modules
- Search for entry points (main.py, index.js, app routes, etc.)
- Find existing use case implementations or feature areas
- Identify domain models, entities, or data structures

**Phase 2: Targeted Questions**
After code discovery, announce how many questions you have, then ask each one **directly in the conversation** — one question per message. Only ask about information that could not be determined from code analysis.

Announce first:
> "I've analyzed the codebase and have [N] questions. I'll ask them one at a time."

For each question:
- Present the question as: `"Question [X] of [N] · [Category]: [The question]\n\n[One sentence explaining why this matters.]"` — where `[Category]` is either `Product/domain` (questions 1–10) or `Architecture/technical` (questions 11–20).
- Offer up to 3 substantive choices plus a "Skip — clear from code" option.
- Always recommend one option by placing it first and appending `(Recommended)` to its label.
- Wait for the user's response before asking the next question.
- Record each answer (or skip) before proceeding.

After the last question: "All questions answered. Confirming scope..."

**Product & Domain Questions:**
1. What is the primary purpose/goal of this project? (1-2 sentences) [if not clear from README/docs]
2. Who are the main user types/actors in this system? [if not evident from code]
3. What are the key use cases this application supports? [if not explicitly documented]
4. What are the main user journeys or workflows users go through? [if not clear from implementation]
5. What are the core domain concepts/entities in this product? [ask for clarification on unclear entities]
6. What are the critical business rules or validation rules? [if not evident from validation code]
7. What triggers each use case? (user actions, scheduled events, external APIs) [if not clear]
8. What are the key product features or capabilities? [if not well-defined in code]
9. Are there different user roles with different permissions? [if auth/permissions exist but aren't clear]
10. What are the success criteria for each major use case? [if not documented]

**Architecture & Technical Questions:**
11. What is the tech stack? [only non-obvious choices or integrations]
12. What are the main functional domains/modules? [ask for clarification on unclear domains]
13. What is the directory/folder structure logic? [only if organization isn't self-evident]
14. What are the main development commands? [if not in package.json scripts or Makefile]
15. Are there critical platform constraints or rules? [if not documented]
16. What is the testing approach? [if tests exist but approach isn't clear]
17. Are there environment variables that need to be documented? [supplement what's found in .env.example]
18. What are common pitfalls or gotchas developers should know? [developer knowledge not in code]
19. Are there special import aliases or path configurations? [if not in tsconfig/webpack config]
20. What external services or APIs does the system integrate with? [clarify purpose if integrations exist]

**Instructions:**
- **Phase 1 — Code Discovery:** Thoroughly analyze the codebase.
- **Phase 2 — Targeted Questions:** Ask each question one at a time in conversation. Wait for each answer before proceeding.
- **Phase 3 — Confirm Scope:** Present the identified functional domains and use cases for confirmation before creating any files. Show a draft domain list and UC list. **Checkpoint: user must confirm scope before proceeding.**
- **Phase 4 — Draft Tier 1 + Tier 2:** Use the Task tool to create one subagent per file (AGENTS.md, architecture.md, product.md) for visible progress. Then run a cross-tier deduplication pass. **Checkpoint: user reviews the UC table, Functional Domains table, and AGENTS.md scope before proceeding.**
- **Phase 5 — Create Tier 3 Skills:** Use the Task tool to create one subagent per skill file. Create 1 sample UC skill + 1 sample domain skill first. **Checkpoint: user reviews depth, structure, and sections.** Incorporate feedback, then create remaining skills in parallel batches of 3–5. Mark each task completed when done.
- **Phase 6 — Final Review:** Run cross-reference consistency check and present summary. **Checkpoint: user confirms all cross-references resolve and file inventory is complete.**

**Checkpoint discipline:** Never proceed past a workflow checkpoint without explicit user confirmation.

## The 3-tier structure to create:

**Tier 1 — AGENTS.md (always loaded, concise)**
Keep ONLY: project overview (1-2 sentences), development commands, platform rules/constraints, import aliases, styling system, common development task recipes, environment variables, testing notes, logging patterns, common pitfalls, and resource links. This is the "how to develop here" doc.

**Must include these sections:**
- Project Overview
- Quick Reference (commands, shortcuts)
- Guidelines and Best Practices (development standards, code style, patterns)
- CRITICAL — Skill Loading Gate (BLOCKING PREREQUISITE) — a hard-gate section placed **before Quick Reference** that instructs the AI to stop and load relevant skills before doing anything else. Include: (1) two categories of skills — domain skills (load any touched) vs UC skills (only if the specific flow is being modified); (2) how to invoke via the skill tool; (3) default for UC skills: skip when in doubt; (4) enforcement: if the agent finds itself reading files without loading skills first, it must stop immediately.
- Skills Reference (organized list of all skills, split into two tables):
  - **Domain Skills table** — columns: `Skill | Topic | Key code areas`
  - **Use Case Skills table** — columns: `Skill | Topic | Load when...`
- After Any Feature Change — CRITICAL — a section at the **end** of AGENTS.md instructing the agent to review whether skill/doc files need updating before every commit. Include update-vs-create distinction, a quick-lookup table mapping code areas to skill files, planning-time creation triggers, and commit-time creation checks.

**Keep concise:** Aim for under 500 lines.

**Tier 2 — AGENTS.md files in subdirectories (always loaded for those directories, concise orientation maps)**
Use tables and bullet lists, avoid prose.

- `AGENTS.md` in architecture-relevant directories: Service overview table, tech stack table, directory structure tree, functional domains table (domain → key components → key functions), architectural constraints, known technical debt.
  - **Must include:** Functional Domains table with columns: `Domain | Purpose | Key Components | Key Functions`
  - Reference domain skills: "For detailed domain information, load skill `domain-{name}`"

- Product-oriented `AGENTS.md` or a `.amp/product.md` referenced by root AGENTS.md: Domain story, core domain concepts, use cases summary table, user journey summaries, domain validation rules.
  - **Use case table columns:** `ID | Use Case | Actor | Trigger | Domains`
  - Reference use case skills: "For detailed use case flows, load skill `uc-{id}-{name}`"
  - **Skill naming:** `uc-{id}-{kebab-case-name}` (e.g., "Withdraw Money" → `uc-01-withdraw-money`)

**Keep concise:** Aim for under 500 lines each.

**Tier 3 — Skills (on-demand, loaded when needed)**
Place in the project's `.agents/skills/` directory (or user-wide `~/.agents/skills/` if intended to be portable).

**UC vs Domain skill separation rule:**
- A UC skill answers: "What does the user do, and what do they see?"
- A domain skill answers: "How is it built, and where does the code live?"
- If a sentence names a file, function, state variable, or prop — it belongs in the domain skill.

**Product Skills (one per use case):**
- **Naming:** `uc-{id}-{kebab-case-name}` (e.g., `uc-01-withdraw-money`)
- Directory: `.agents/skills/uc-{id}-{kebab-case-name}/SKILL.md`
- Frontmatter: `description: "[what it covers]. Use when [specific scenarios]."`
- **Prescribed sections:** Summary, Actor & Preconditions, Trigger, Main Flow, Alternative/Error Flows, Cross-references
- **Keep concise:** Aim for 30–50 lines. 500 is a hard max.
- Use the Task tool for parallel creation in batches of 3–5.

**Architecture Skills (one per functional domain):**
- **Naming:** `domain-{domain-name}` (e.g., `domain-auth`)
- Directory: `.agents/skills/domain-{domain-name}/SKILL.md`
- Frontmatter: `description: "[what it covers]. Use when [specific scenarios]."`
- **Prescribed sections:** Summary, Data Flows (bullet-point summaries, NOT diagrams), Domain Validation Rules, Entity Schemas, Formulas/Calculation Logic (if applicable), External API Patterns (only non-obvious details), Backend Functions (compact table), Cross-references
- **Section inclusion rule:** Only include sections with substantive content. Omit empty sections.
- **Keep concise:** Aim for 60–120 lines. 500 is a hard max.
- Use the Task tool for parallel creation in batches of 3–5.

## Critical rules:
1. **Content conciseness:** Every file should be concise and focused. No redundant information.
2. **ZERO content overlap** between tiers. If it's in a Tier 2 file, remove it from AGENTS.md. If it's in a skill, keep only summary in Tier 2.
3. **File size limits:**
   - AGENTS.md (root): under 500 lines
   - Each Tier 2 AGENTS.md: under 500 lines
   - Each domain skill: 60–120 lines (500 hard max)
   - Each UC skill: 30–50 lines (500 hard max)
4. **Cross-referencing:** Tier 2 files reference skills using skill names. Each skill cross-references related skills.
5. **Domain-use case linking:** Use case Domains column must use the same domain names as the Functional Domains table.
6. **Skill naming conventions:** UC skills: `uc-{id}-{name}`, Domain skills: `domain-{name}`
7. **Parallel skill creation:** Use Task tool subagents in batches of 3–5.
8. **Quality over quantity:** Every line should pass: "Would removing this cause the AI agent to make mistakes?"
9. **Signal-to-noise:** Tell the agent WHERE things are and HOW they connect — not WHAT the code says. Don't include ASCII diagrams, code snippets duplicating source files, UI descriptions, full arrays copy-pasted from source, prop tables, or "None" sections.

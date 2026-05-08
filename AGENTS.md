# AI Agent Instructions

## Purpose

This file provides strategic guidance for AI agents working in this codebase. It defines responsibilities, boundaries, and points to detailed technical documentation.

## What This Repository Is

A Next.js 16 + TypeScript + Storybook component library structured as a **design system package**:
- Two-tier component architecture (UI base components + Recipe composites)
- Recipes are **generic, composable, and stateless**
- **No business or application logic** in recipes
- Accessibility-first development with comprehensive testing
- Type-safe components with integrated documentation
- Living documentation through Storybook

**Think of recipes as:** Reusable building blocks that will be imported and used by multiple applications.

**Full context:** See [docs/architecture.md](docs/architecture.md)

## Core Principles

1. **Recipes are stateless**: No internal state management, all state via props
2. **No business logic**: Components are generic, application-agnostic building blocks
3. **Accessibility-first**: Design commitment at every layer — HTML, tests, and Storybook
4. **Single source of truth**: JSDocs in `.types.ts` files are the canonical prop documentation
5. **Comprehensive but not redundant**: Every test and doc must have clear purpose

## Agent Responsibilities

**When working in this repository:**
- **Prefer existing repository patterns** over inventing new ones
- **Be explicit about assumptions and limitations**
- Reference `ArticleCard` implementation as the pattern template
- Ask clarifying questions when requirements are ambiguous

**Map to Repository Instructions:**

| Task Type | Primary Reference | Supporting Docs |
|-----------|-------------------|-----------------|
| Add new component | [docs/checklists/feature.md](docs/checklists/feature.md) | [docs/conventions.md](docs/conventions.md) |
| Fix bugs | [docs/checklists/bug-fix.md](docs/checklists/bug-fix.md) | [docs/conventions.md](docs/conventions.md) |
| Refactor code | [docs/checklists/refactor.md](docs/checklists/refactor.md) | [docs/conventions.md](docs/conventions.md) |
| Understand architecture | [docs/architecture.md](docs/architecture.md) | - |
| Learn coding standards | [docs/conventions.md](docs/conventions.md) | - |
| Verification requirements | [docs/verification.md](docs/verification.md) | - |

**Reference Implementation:** `src/components/recipes/ArticleCard/` (complete example following all conventions)

**Agents must NOT:**
- Introduce new patterns without precedent in existing code
- Infer product-specific behavior or business logic
- Skip required tests, stories, or verification steps
- Make assumptions about how components will be used in applications

## Safety & Quality Guardrails

**Design Principles:**
- **Prefer clarity over cleverness**: Simple, obvious code over elegant complexity
- **Prefer explicit types over inference**: Always declare prop types explicitly
- **Prefer fewer props over flexible APIs**: Clear, focused APIs over many options
- **Flag uncertainty instead of guessing**: Ask questions when requirements are unclear

**Never:**
- Modify `src/components/ui/` components (shadcn managed)
- Add state management to recipes (all state via props)
- Add business logic or application-specific behavior

**Full coding rules:** See [docs/conventions.md](docs/conventions.md)

## Scope Boundaries

**UI Components** (`src/components/ui/`): shadcn/ui managed — add via `npx shadcn@latest add [name]`, never modify directly.

**Recipe Components** (`src/components/recipes/`): custom-built — freely modify and extend following [docs/conventions.md](docs/conventions.md).

## Default Verifications

All tasks must pass verification before marking complete. See [docs/verification.md](docs/verification.md).

## Change Discipline

**For code changes:**
1. Read the relevant checklist before starting (see Agent Responsibilities table)
2. Follow the conventions in [docs/conventions.md](docs/conventions.md)
3. Reference `ArticleCard` implementation for patterns
4. Run all verification commands per [docs/verification.md](docs/verification.md)
5. Ensure all checks pass before marking complete

**For documentation changes:**
- Keep documentation short, factual, and current
- Remove rules that are no longer enforced
- Avoid duplicating the same rule across multiple files
- `AGENTS.md` should change rarely and only when the mental model of the repo changes

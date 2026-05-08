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

## Core Principles

1. **Recipes are stateless**: No internal state management, all state via props
2. **No business logic**: Components are generic, application-agnostic building blocks
3. **Accessibility-first**: Use semantic HTML and `getByRole` queries
4. **Single source of truth**: JSDocs in `.types.ts` files document props
5. **Test behavior, not implementation**: Focus on user interactions
6. **Semantic HTML over divs**: Use `<article>`, `<section>`, `<nav>`, `<header>`
7. **Comprehensive but not redundant**: Every test and doc must have clear purpose

## Repository Context

**Tech Stack:**
- Framework: Next.js 16.2.5 (App Router)
- Language: TypeScript 5
- Styling: Tailwind CSS 4 + CVA
- Components: Radix UI + shadcn/ui
- Testing: Vitest + Testing Library + Playwright
- Documentation: Storybook 10.3.6

**Project Structure:**
```
src/
├── app/                 # Next.js pages
├── components/
│   ├── ui/              # shadcn/ui base (don't modify)
│   └── recipes/         # Custom components (build here)
├── lib/                 # Utilities (cn, etc.)
└── stories/             # Storybook examples
```

**Development Workflow:**
```bash
npm run dev              # Next.js at :3000
npm run storybook        # Storybook at :6006
npm test                 # Vitest watch mode
npm run lint             # ESLint check
```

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
- Use `getByClassName` queries
- Inline types (always in `.types.ts` files)
- Add `argTypes` in Storybook stories
- Use generic `<div>` when semantic HTML exists

**Always:**
- Keep recipes stateless and composable
- Add JSDoc comments for all props in `.types.ts` files
- Use `getByRole` queries first
- Export through `index.ts`
- Use `@/` import alias
- Run verification commands before marking complete

## Default Verifications

Pre-commit checks that must always pass:

```bash
npm run lint       # Must be clean
npm test           # All tests passing
npm run storybook  # Visual + a11y check
```

## Scope Boundaries

**UI Components** (`src/components/ui/`):
- Source: shadcn/ui CLI
- DO NOT modify directly
- Add new: `npx shadcn@latest add [name]`

**Recipe Components** (`src/components/recipes/`):
- Source: Custom-built
- Freely modify and extend
- Must follow all conventions in [docs/conventions.md](docs/conventions.md)

## Change Discipline

**For code changes:**
1. Read the relevant checklist before starting (see Agent Responsibilities table)
2. Follow the conventions in [docs/conventions.md](docs/conventions.md)
3. Reference `ArticleCard` implementation for patterns
4. Run all verification commands
5. Ensure all checks pass before marking complete

**For documentation changes:**
- Keep documentation short, factual, and current
- Remove rules that are no longer enforced
- Avoid duplicating the same rule across multiple files
- `AGENTS.md` should change rarely and only when the mental model of the repo changes

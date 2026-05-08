# AI Dev Skillshare Demo

Next.js + Storybook demo showing the impact of well-structured documentation on AI-assisted development.

## Purpose

This repository demonstrates the difference between:

- 🚫 **`main` branch** - Minimal documentation (unclear context)
- ✅ **`01-agentic-instructions` branch** - Comprehensive, scannable instructions

Better documentation = more effective AI assistance.

## Documentation Structure

This branch includes minimal, maintainable docs designed for AI agents:

| File                                                           | Purpose                              | Scan Time |
| -------------------------------------------------------------- | ------------------------------------ | --------- |
| **[AGENTS.md](AGENTS.md)**                                     | High-level guide & responsibility map | ~20 sec   |
| **[docs/conventions.md](docs/conventions.md)**                 | Detailed coding standards            | ~45 sec   |
| **[docs/verification.md](docs/verification.md)**               | Verification commands & pass criteria | ~15 sec   |
| **[docs/architecture.md](docs/architecture.md)**               | System overview and design decisions | ~60 sec   |
| **[docs/checklists/feature.md](docs/checklists/feature.md)**   | Add new components workflow          | ~30 sec   |
| **[docs/checklists/bug-fix.md](docs/checklists/bug-fix.md)**   | Fix bugs workflow                    | ~25 sec   |
| **[docs/checklists/refactor.md](docs/checklists/refactor.md)** | Improve code workflow                | ~30 sec   |

**For AI Assistants**: Read AGENTS.md first for strategic guidance, then reference conventions.md, architecture.md, and checklists as needed.

## Quick Start

```bash
# Install
npm install

# Development
npm run dev              # Next.js at http://localhost:3000
npm run storybook        # Storybook at http://localhost:6006

# Testing
npm test                 # Run tests
npm run test:coverage    # Coverage report

# Code Quality
npm run lint             # Check linting
```

## Tech Stack

- **Framework**: Next.js 16.2.5 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 + CVA
- **Components**: Radix UI + shadcn/ui
- **Testing**: Vitest + Testing Library + Playwright
- **Docs**: Storybook 10.3.6
- **Linting**: ESLint 9

## Project Structure

```
src/
├── app/                 # Next.js pages
├── components/
│   ├── ui/              # shadcn/ui base (don't modify)
│   └── recipes/         # Custom components (build here)
├── lib/                 # Utilities (cn, etc.)
└── stories/             # Storybook examples
```

## Component Pattern

Every recipe component follows this structure:

```
ComponentName/
├── ComponentName.tsx
├── ComponentName.types.ts
├── ComponentName.test.tsx
├── ComponentName.stories.tsx
└── index.ts
```

See `src/components/recipes/ArticleCard/` for reference implementation.

## Key Conventions

**Testing**

- Always use `getByRole` queries (accessibility-first)
- Test user behavior, not implementation
- Comprehensive but not redundant

**TypeScript**

- Types in separate `.types.ts` files
- Never inline types

**Styling**

- Semantic HTML (`<article>`, `<section>`, not `<div>`)
- CVA for variants, `cn()` for conditionals
- Tailwind utility classes only

**Imports**

- Use `@/` alias for all src imports
- Export through `index.ts`

**Full details**: See [docs/conventions.md](docs/conventions.md)

## Adding Components

**shadcn/ui components:**

```bash
npx shadcn@latest add [component-name]
```

**Custom components:**

1. Create folder in `src/components/recipes/`
2. Follow 5-file pattern above
3. See [docs/checklists/feature.md](docs/checklists/feature.md)

## Demo Comparison

```bash
# Minimal documentation (baseline)
git checkout main

# Comprehensive documentation (impact)
git checkout 01-agentic-instructions
```

Ask an AI to create the same component on both branches and compare:

- Number of questions asked
- Files created
- Code quality (tests, types, accessibility)
- Time to completion

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)
- [Vitest](https://vitest.dev/)
- [Storybook](https://storybook.js.org/docs)

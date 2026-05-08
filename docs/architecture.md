# Architecture Overview

System structure, tech decisions, and component hierarchy.

## Tech Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Framework | Next.js | 16.2.5 | React framework with App Router |
| Language | TypeScript | 5 | Type safety |
| Styling | Tailwind CSS | 4 | Utility-first CSS |
| Components | Radix UI + shadcn/ui | Latest | Accessible primitives |
| Icons | Lucide React | 1.14.0 | Icon library |
| Testing | Vitest | 4.1.5 | Unit and integration tests |
| Browser Testing | Playwright | 1.59.1 | Cross-browser testing |
| Component Docs | Storybook | 10.3.6 | Component development |
| Linting | ESLint | 9 | Code quality |

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── components/
│   ├── ui/                 # shadcn/ui base components
│   └── recipes/            # Custom composite components
├── lib/
│   └── utils.ts            # Utilities (cn, etc.)
└── stories/                # Storybook examples
```

## Component Architecture

**Two-tier system:**

```
Recipe Components (recipes/)
  ↓ compose
UI Components (ui/)
  ↓ use
Radix UI Primitives
```

**UI Components** (`src/components/ui/`)
- Source: shadcn/ui CLI
- DO NOT modify directly
- Add new: `npx shadcn@latest add [name]`
- Examples: Button, Card, Input, Dialog

**Recipe Components** (`src/components/recipes/`)
- Source: Custom-built
- Freely modify and extend
- Compose UI components
- Examples: ArticleCard, ProfileHeader

**Component folder structure:**
```
ComponentName/
├── ComponentName.tsx
├── ComponentName.types.ts
├── ComponentName.test.tsx
├── ComponentName.stories.tsx
└── index.ts
```

Why this pattern?
- Colocation: Related files together
- Discoverability: Easy to find assets
- Scalability: Works for any size
- Testability: Tests next to code

## Testing Strategy

**Testing pyramid:**
- Most: Unit/component tests (Vitest)
- Some: Integration tests (Vitest)
- Minimal: E2E tests (Playwright, future)

**Key principle:** Test from user's perspective — behavior, not implementation.

See [docs/conventions.md](docs/conventions.md) for query priority and test standards.
See [docs/checklists/](docs/checklists/) for testing workflows.

## Development Commands

```bash
npm run dev              # Next.js at :3000
npm run storybook        # Storybook at :6006
npm test                 # Vitest watch mode
npm run test:coverage    # Coverage report
npm run lint             # ESLint check
```

## Data Flow

Props-based component composition:
```
Parent → Recipe → UI → Radix Primitive
```

Future state management options:
- Local state: React Context
- Server state: React Query / SWR
- Forms: React Hook Form + Zod

## Accessibility

Built-in at every layer:
- Radix UI: ARIA patterns automatic
- Tests: `getByRole` simulates screen readers
- Storybook: a11y addon for violations
- Semantic HTML: Prefer `<article>`, `<section>` over `<div>`

Manual testing: NVDA, JAWS, VoiceOver

## Build and Deployment

```bash
npm run build             # Next.js production build
npm run start             # Production server
npm run build-storybook   # Static Storybook
```

Environment variables:
- `.env.local` - Local dev (gitignored)
- `.env.production` - Production

## Key Design Decisions

**Why shadcn/ui?**
- Copy components, don't install package
- Full control over code
- Radix UI primitives (accessible)
- Tailwind-styled (matches our approach)

**Why Storybook?**
- Develop components in isolation
- Living documentation
- Accessibility addon built-in
- Visual regression testing ready

**Why Vitest?**
- Fast (Vite-powered)
- Jest-compatible API
- TypeScript out of the box
- Great DX (error messages, UI)

**Why Tailwind CSS?**
- Utility-first (rapid development)
- No CSS file sprawl
- Consistent design tokens
- Excellent DX with IntelliSense

## References

- [Next.js App Router](https://nextjs.org/docs/app)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Radix UI](https://www.radix-ui.com/primitives)
- [shadcn/ui](https://ui.shadcn.com/)
- [Vitest](https://vitest.dev/guide/)
- [Testing Library](https://testing-library.com/docs/queries/about/#priority)

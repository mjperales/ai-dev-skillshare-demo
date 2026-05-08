# AI Agent Instructions

Direct coding conventions for this Next.js 16 + TypeScript + Storybook + Vitest project.

## Component Structure (REQUIRED)

Every recipe component must follow this exact structure:

```
src/components/recipes/ComponentName/
├── ComponentName.tsx
├── ComponentName.types.ts
├── ComponentName.test.tsx
├── ComponentName.stories.tsx
└── index.ts
```

**Component locations:**
- `src/components/ui/` - shadcn/ui base components (DO NOT modify, add via `npx shadcn@latest add [name]`)
- `src/components/recipes/` - Custom components (BUILD HERE)

## Testing (NON-NEGOTIABLE)

**Query priority:**
1. `getByRole` (ALWAYS use first)
2. `getByLabelText` (forms)
3. `getByText` (last resort)
4. ❌ Never use `getByTestId` or `getByClassName`

**What to test:**
- Default rendering with required props
- User interactions (clicks, typing)
- Conditional rendering (optional props, states)
- Accessibility via role queries

**What NOT to test:**
- Implementation details (state, methods)
- Library code (Radix UI, shadcn)
- Redundant assertions

**Verify tests:**
```bash
npm test ComponentName     # Run specific component tests
npm run test:coverage      # Check coverage
```

## TypeScript

**Types must be in separate `.types.ts` files:**
```typescript
// ComponentName.types.ts
export interface ComponentNameProps {
  title: string
  description?: string
}
```

**Naming:**
- Props: `ComponentNameProps` or `ComponentNameRecipeProps`
- Events: `ComponentNameEvents`
- Variants: `ComponentNameVariants`

## Styling

**Semantic HTML (required):**
- Use `<article>`, `<section>`, `<nav>`, `<header>` not `<div>`

**Class handling:**
- Variants: Use CVA (`class-variance-authority`)
- Conditionals: Use `cn()` from `@/lib/utils`
- Icons: Lucide React only

**Example:**
```typescript
import { cn } from '@/lib/utils'
<div className={cn('base', isActive && 'active', className)} />
```

## Imports

**Always use `@/` alias:**
```typescript
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
```

**Always export through `index.ts`:**
```typescript
export { ComponentName } from './ComponentName'
export type { ComponentNameProps } from './ComponentName.types'
```

## Storybook

**Required stories:**
- Default state
- All variants (if applicable)
- Edge cases (long text, empty states)

**Use `args` pattern (required):**
```typescript
export const Default: Story = {
  args: { title: 'Title', description: 'Description' }
}
```

**Verify stories:**
```bash
npm run storybook          # Launch at localhost:6006
```

Check Accessibility tab in Storybook for violations.

## Pre-commit Checklist

```bash
npm run lint               # Fix any errors
npm test                   # All tests passing
npm run storybook          # Verify visually
```

## Quick Reference

**See:** `src/components/recipes/ArticleCard/` for complete example

**More details:**
- System architecture: `docs/architecture.md`
- Step-by-step workflow: `docs/checklists/feature.md`

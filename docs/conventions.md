# Coding Conventions

Detailed technical standards for this Next.js 16 + TypeScript + Storybook project.

## Design System Philosophy

This repository is structured as a **design system package** intended for use across multiple applications.

**Recipe Component Requirements:**
- **Stateless**: All state management via props, no internal state
- **Generic**: Application-agnostic, no business logic
- **Composable**: Can be combined with other recipes and UI components
- **Reusable**: Work in any application context without modification

**Think of recipes as:** Building blocks that applications import and compose, similar to Material-UI, Chakra UI, or shadcn/ui components.

**Example - ArticleCard:**
- ✅ Accepts data via props (`title`, `description`, `buttonConfig`)
- ✅ Renders UI based on props
- ✅ Delegates actions via callbacks (`onClick`)
- ❌ Does NOT fetch data
- ❌ Does NOT contain routing logic
- ❌ Does NOT make assumptions about application state

## Component Structure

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

## TypeScript Standards

### Types Files

**Types must be in separate `.types.ts` files:**

```typescript
// ComponentName.types.ts
export interface ComponentNameProps {
  title: string
  description?: string
}
```

### JSDoc Requirements

**All props in `.types.ts` files must have JSDoc comments:**

```typescript
// ComponentName.types.ts
export interface ComponentNameProps {
  /**
   * The title of the component
   */
  title: string
  /**
   * Optional description text
   */
  description?: string
}
```

**Why JSDocs are required:**
- Single source of truth for prop documentation
- Storybook automatically extracts descriptions for Controls panel
- TypeScript types and documentation stay synchronized
- No need for redundant `argTypes` in story files

**Example:** See `src/components/recipes/ArticleCard/ArticleCard.types.ts`

### Naming Conventions

- Props: `ComponentNameProps` or `ComponentNameRecipeProps`
- Events: `ComponentNameEvents`
- Variants: `ComponentNameVariants`

## Testing Standards

### Query Priority

1. `getByRole` (ALWAYS use first)
2. `getByLabelText` (forms)
3. `getByText` (last resort)
4. ❌ Never use `getByTestId` or `getByClassName`

**Why:** Queries mirror how users and assistive technologies interact with your app.

### What to Test

- Default rendering with required props
- User interactions (clicks, typing)
- Conditional rendering (optional props, states)
- Accessibility via role queries

### What NOT to Test

- Implementation details (state, methods)
- Library code (Radix UI, shadcn)
- Redundant assertions

### Verification Commands

```bash
npm test ComponentName     # Run specific component tests
npm run test:coverage      # Check coverage
```

## Styling Standards

### Semantic HTML (Required)

Use semantic elements, not generic divs:

```typescript
// ✅ Good
<article>
  <header>
    <h2>{title}</h2>
  </header>
  <section>{content}</section>
</article>

// ❌ Bad
<div>
  <div>
    <div>{title}</div>
  </div>
  <div>{content}</div>
</div>
```

### CTA Groups

When a recipe contains multiple CTAs (buttons or links), wrap them based on count:

- **3 or more CTAs**: wrap in `<ul>` with an `aria-label` prop (default: `"actions"`)
- **Fewer than 3 CTAs**: wrap in a plain `<div>`

The `aria-label` must be an explicit prop with a default value — never hardcoded.

The `<ul>` must be visually unstyled so layout is identical regardless of CTA count. Apply `list-none p-0 m-0` on the `<ul>` and `list-none` on each `<li>` to strip browser defaults.

```typescript
// ✅ 3+ CTAs — semantic list, labelled for screen readers, visually unstyled
type MyRecipeProps = {
  /**
   * Accessible label for the actions group
   * @default "actions"
   */
  actionsLabel?: string
}

<ul aria-label={actionsLabel} className="list-none p-0 m-0">
  <li className="list-none"><Button>Save</Button></li>
  <li className="list-none"><Button>Share</Button></li>
  <li className="list-none"><Button>Delete</Button></li>
</ul>

// ✅ Fewer than 3 CTAs — plain wrapper
<div>
  <Button>Read more</Button>
  <Button>Save</Button>
</div>
```

### Class Handling

- **Variants**: Use CVA (`class-variance-authority`)
- **Conditionals**: Use `cn()` from `@/lib/utils`
- **Icons**: Lucide React only

**Example:**

```typescript
import { cn } from '@/lib/utils'

<div className={cn('base-class', isActive && 'active-class', className)} />
```

## Storybook Standards

### Required Stories

- Default state
- All variants (if applicable)
- Edge cases (long text, empty states)

### Use Args Pattern (Required)

```typescript
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { ComponentName } from './ComponentName'

const meta: Meta<typeof ComponentName> = {
  title: 'Recipes/ComponentName',
  component: ComponentName,
  args: {
    title: 'Example Title',
    description: 'Example description'
  }
}

export default meta

type Story = StoryObj<typeof ComponentName>

export const Default: Story = {}

export const WithLongText: Story = {
  args: {
    title: 'A very long title that demonstrates how the component handles extensive text content'
  }
}
```

### No argTypes Rule

❌ **Do NOT use `argTypes` in story files**

Storybook automatically extracts prop documentation from JSDocs in your `.types.ts` files.

**Why this matters:**
- Keeps story files clean and focused on examples
- Single source of truth (JSDocs in `.types.ts`)
- Documentation and types stay synchronized
- Reduces maintenance burden

**Example:**

```typescript
// ❌ Bad - Don't do this
const meta: Meta<typeof ComponentName> = {
  component: ComponentName,
  argTypes: {
    title: {
      description: 'The title of the component',
      control: 'text'
    }
  }
}

// ✅ Good - Documentation comes from JSDocs
const meta: Meta<typeof ComponentName> = {
  component: ComponentName,
  args: {
    title: 'Example Title'
  }
}
```

**Reference:** See `src/components/recipes/ArticleCard/ArticleCard.stories.tsx` and `ArticleCard.types.ts`

### Verification

```bash
npm run storybook  # Launch at localhost:6006
```

Check the Accessibility tab in Storybook for violations.

## Import Standards

### Always Use @/ Alias

```typescript
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { ComponentNameProps } from './ComponentName.types'
```

### Always Export Through index.ts

```typescript
// index.ts
export { ComponentName } from './ComponentName'
export type { ComponentNameProps } from './ComponentName.types'
```

## Verification

Before marking any work complete, see [docs/verification.md](docs/verification.md).

## Quick Reference

**Complete example:** `src/components/recipes/ArticleCard/`

**More details:**
- Strategic guidance: `AGENTS.md`
- System architecture: `docs/architecture.md`
- Workflows: `docs/checklists/`

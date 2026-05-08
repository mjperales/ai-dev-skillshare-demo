# AI Agent Instructions

This file provides direct instructions for AI assistants working in this codebase.

## Project Overview

Next.js 16 application with TypeScript, Tailwind CSS, Storybook, and Vitest. We build accessible, well-tested UI components using shadcn/ui and Radix UI primitives.

## Component Structure Pattern

Every component must follow this exact structure:

```
src/components/[ui|recipes]/ComponentName/
├── ComponentName.tsx           # Component implementation
├── ComponentName.types.ts      # TypeScript interfaces and types
├── ComponentName.test.tsx      # Vitest tests
├── ComponentName.stories.tsx   # Storybook stories
└── index.ts                    # Export statement
```

### Component Categories

- **`src/components/ui/`** - Base shadcn/ui components. DO NOT modify these directly. Add new ones using `npx shadcn@latest add [component-name]`
- **`src/components/recipes/`** - Custom composite components built from UI components. This is where you create new components.

## Testing Requirements

### Always Use Accessibility-First Queries

**✅ DO**: Use `getByRole` as your first choice
```typescript
screen.getByRole('button', { name: 'Submit' })
screen.getByRole('heading', { name: 'Welcome' })
screen.getByRole('textbox', { name: 'Email' })
```

**❌ DON'T**: Use `getByTestId` or `getByClassName` unless absolutely necessary

### Test User Behavior, Not Implementation

**✅ DO**: Test what users see and do
```typescript
it('should submit form when user clicks submit button', () => {
  render(<ContactForm />)
  const submitButton = screen.getByRole('button', { name: 'Submit' })
  fireEvent.click(submitButton)
  expect(screen.getByText('Form submitted')).toBeInTheDocument()
})
```

**❌ DON'T**: Test internal state or implementation details
```typescript
// Bad - testing implementation details
expect(component.state.isSubmitting).toBe(true)
```

### Comprehensive But Not Redundant

Write tests that cover:
1. **Default rendering** - Component renders with required props
2. **User interactions** - Clicks, typing, form submission
3. **Conditional rendering** - Optional props, error states
4. **Accessibility** - Screen readers can use the component

**❌ DON'T**: Write multiple tests that assert the same behavior
**❌ DON'T**: Test library code (e.g., testing that Radix UI works)

### Test Examples

```typescript
describe('ArticleCard', () => {
  it('should render with all content', () => {
    render(<ArticleCard title="Title" description="Desc" footerText="Footer" />)
    expect(screen.getByText('Title')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Read more' })).toBeInTheDocument()
  })

  it('should render without optional footer', () => {
    render(<ArticleCard title="Title" description="Desc" />)
    expect(screen.queryByText('Footer')).not.toBeInTheDocument()
  })
})
```

## TypeScript Conventions

### Always Separate Types

**✅ DO**: Define types in `ComponentName.types.ts`
```typescript
// ArticleCard.types.ts
export interface ArticleCardRecipeProps {
  title: string
  description: string
  footerText?: string
}
```

**❌ DON'T**: Define types inline in component files
```typescript
// ArticleCard.tsx - Bad!
export const ArticleCard = ({ title }: { title: string }) => { }
```

### Type Naming Convention

- Component props: `ComponentNameProps` or `ComponentNameRecipeProps`
- Events/callbacks: `ComponentNameEvents`
- Variants: `ComponentNameVariants`

## Styling Guidelines

### Use Semantic HTML First

**✅ DO**: Choose semantic elements
```typescript
<article>
  <header>
    <h2>Title</h2>
  </header>
  <section>Content</section>
</article>
```

**❌ DON'T**: Use divs for everything
```typescript
<div>
  <div>Title</div>
  <div>Content</div>
</div>
```

### Use CVA for Variants

**✅ DO**: Use `class-variance-authority` for component variants
```typescript
import { cva } from 'class-variance-authority'

const buttonVariants = cva('base-classes', {
  variants: {
    variant: {
      default: 'bg-primary',
      outline: 'border border-input'
    }
  }
})
```

**❌ DON'T**: Use inline conditional classes
```typescript
className={isOutline ? 'border border-input' : 'bg-primary'}
```

### Use cn() for Conditional Classes

**✅ DO**: Use the `cn()` utility from `@/lib/utils`
```typescript
import { cn } from '@/lib/utils'

<div className={cn('base-class', isActive && 'active-class', className)} />
```

### Icons

**✅ DO**: Use Lucide React icons
```typescript
import { ChevronRight } from 'lucide-react'
<ChevronRight className="h-4 w-4" />
```

**❌ DON'T**: Use emoji or other icon libraries

## Storybook Requirements

Every visual component must have a Storybook story with at minimum:

1. **Default state** - Standard usage
2. **All variants** - If component has variants
3. **Edge cases** - Empty states, long text, etc.

**✅ DO**: Use `args` pattern
```typescript
export const Default: Story = {
  args: {
    title: 'Article Title',
    description: 'Article description'
  }
}
```

**❌ DON'T**: Hardcode props
```typescript
// Bad
export const Default = () => <ArticleCard title="Title" description="Desc" />
```

## Import Conventions

### Use Path Alias

**✅ DO**: Use `@/` for src imports
```typescript
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
```

**❌ DON'T**: Use relative imports
```typescript
import { Button } from '../../../components/ui/button'
```

### Export Through index.ts

**✅ DO**: Create clean public API
```typescript
// index.ts
export { ArticleCard } from './ArticleCard'
export type { ArticleCardRecipeProps } from './ArticleCard.types'

// Usage elsewhere
import { ArticleCard } from '@/components/recipes/ArticleCard'
```

## Code Quality

### Run Before Committing

```bash
npm run lint        # Check linting
npm test           # Run tests
npm run storybook  # Visual verification
```

### Accessibility Checklist

- Use semantic HTML elements
- Include proper ARIA labels where needed
- Ensure keyboard navigation works
- Test with screen reader queries (`getByRole`)
- Check Storybook a11y addon

## Common Patterns

### Creating a New Recipe Component

1. Create folder: `src/components/recipes/ComponentName/`
2. Create files: `ComponentName.tsx`, `ComponentName.types.ts`, `ComponentName.test.tsx`, `ComponentName.stories.tsx`, `index.ts`
3. Build component using UI components from `src/components/ui/`
4. Write comprehensive tests using `getByRole`
5. Create Storybook stories for all states
6. Verify accessibility in Storybook
7. Export through `index.ts`

### Using UI Components

```typescript
// Import shadcn/ui components
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

// Compose into recipes
export const ArticleCard = ({ title, description }: Props) => (
  <Card>
    <CardHeader>
      <h2>{title}</h2>
    </CardHeader>
    <CardContent>
      <p>{description}</p>
      <Button>Read more</Button>
    </CardContent>
  </Card>
)
```

## Questions to Ask

If you're unsure about a task, ask:

1. Should this be in `ui/` or `recipes/`? (Recipes = custom, UI = shadcn only)
2. What variants does this component need?
3. What are all the user interactions to test?
4. What accessibility concerns exist?
5. Does this need responsive behavior?

## References

- See `src/components/recipes/ArticleCard/` for a complete example
- Review `docs/architecture.md` for system overview
- Check `docs/checklists/feature.md` for step-by-step workflow

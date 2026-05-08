# Feature Development Checklist

Use this checklist when creating a new feature or component to ensure consistency and quality.

## Before You Start

- [ ] Understand the component requirements
- [ ] Identify if this is a UI component (shadcn) or Recipe component (custom)
- [ ] List all props and their types
- [ ] Identify all component states (default, loading, error, empty, etc.)
- [ ] List all user interactions
- [ ] Identify accessibility requirements

## 1. Create Component Structure

- [ ] Create component folder in correct location:
  - `src/components/ui/` if adding shadcn component
  - `src/components/recipes/` if creating custom recipe
- [ ] Create `ComponentName.tsx` file
- [ ] Create `ComponentName.types.ts` file
- [ ] Create `ComponentName.test.tsx` file
- [ ] Create `ComponentName.stories.tsx` file
- [ ] Create `index.ts` file for exports

## 2. Define Types (`ComponentName.types.ts`)

- [ ] Create component props interface
- [ ] Use descriptive name: `ComponentNameProps` or `ComponentNameRecipeProps`
- [ ] Document complex props with JSDoc comments
- [ ] Export all types that will be used externally

```typescript
// Example
export interface ArticleCardRecipeProps {
  /** Article title - displayed in header */
  title: string
  /** Article description */
  description: string
  /** Optional footer text */
  footerText?: string
}
```

## 3. Implement Component (`ComponentName.tsx`)

### Structure

- [ ] Import types from `.types.ts` file
- [ ] Import UI components using `@/` alias
- [ ] Use semantic HTML elements
- [ ] Add proper TypeScript types

### Styling

- [ ] Use Tailwind utility classes
- [ ] Use `cn()` for conditional classes
- [ ] If component has variants, use CVA
- [ ] Ensure responsive design (mobile-first)

### Accessibility

- [ ] Use semantic HTML (`<article>`, `<section>`, `<nav>`, not `<div>`)
- [ ] Add ARIA labels where needed
- [ ] Ensure keyboard navigation works
- [ ] Proper heading hierarchy (h1, h2, h3, etc.)
- [ ] Interactive elements are focusable

### Code Quality

- [ ] No inline styles
- [ ] No hardcoded strings (consider i18n future)
- [ ] Consistent naming conventions
- [ ] Clean, readable code

## 4. Write Tests (`ComponentName.test.tsx`)

### Setup

- [ ] Import test utilities: `describe`, `it`, `expect` from vitest
- [ ] Import `render`, `screen` from Testing Library
- [ ] Import component and types

### Test Coverage

- [ ] **Default Rendering**: Component renders with required props
  ```typescript
  it('should render with required props', () => {
    render(<ComponentName {...requiredProps} />)
    expect(screen.getByRole('...')).toBeInTheDocument()
  })
  ```

- [ ] **Optional Props**: Component handles optional props correctly
  ```typescript
  it('should render without optional prop', () => {
    render(<ComponentName title="Test" />)
    expect(screen.queryByText('Optional')).not.toBeInTheDocument()
  })
  ```

- [ ] **User Interactions**: All interactive elements work
  ```typescript
  it('should handle button click', () => {
    render(<ComponentName />)
    const button = screen.getByRole('button', { name: 'Submit' })
    fireEvent.click(button)
    expect(screen.getByText('Clicked')).toBeInTheDocument()
  })
  ```

- [ ] **Accessibility**: Screen reader can use component
  ```typescript
  // All interactive elements should be found by role
  screen.getByRole('button', { name: 'Label' })
  screen.getByRole('heading', { name: 'Title' })
  ```

### Test Quality

- [ ] Use `getByRole` as first choice for queries
- [ ] Test user behavior, not implementation details
- [ ] One test per behavior/scenario
- [ ] No redundant tests
- [ ] Clear, descriptive test names
- [ ] No testing of library code (Radix, shadcn)

### Run Tests

- [ ] Run tests: `npm test ComponentName`
- [ ] All tests passing
- [ ] Check coverage: `npm run test:coverage`
- [ ] Coverage is adequate (aim for 80%+)

## 5. Create Storybook Stories (`ComponentName.stories.tsx`)

### Setup

- [ ] Import component and Meta from Storybook
- [ ] Define meta configuration
- [ ] Set correct story path: `'Recipes/ComponentName'` or `'UI/ComponentName'`

### Story Coverage

- [ ] **Default Story**: Standard usage with typical props
  ```typescript
  export const Default: Story = {
    args: {
      title: 'Example Title',
      description: 'Example description'
    }
  }
  ```

- [ ] **All Variants**: If component has variants, show each
  ```typescript
  export const Outline: Story = {
    args: {
      variant: 'outline'
    }
  }
  ```

- [ ] **Edge Cases**: Long text, empty states, etc.
  ```typescript
  export const LongText: Story = {
    args: {
      description: 'Very long description...'
    }
  }

  export const WithoutOptional: Story = {
    args: {
      title: 'Title only'
    }
  }
  ```

### Story Quality

- [ ] Use `args` pattern, not hardcoded props
- [ ] Include JSDoc comments for complex stories
- [ ] Stories demonstrate real-world usage

### Verify in Storybook

- [ ] Run Storybook: `npm run storybook`
- [ ] Navigate to your component
- [ ] All stories render correctly
- [ ] Check **Accessibility** tab - no violations
- [ ] Test keyboard navigation
- [ ] Test responsive behavior

## 6. Create Public Exports (`index.ts`)

- [ ] Export component
  ```typescript
  export { ComponentName } from './ComponentName'
  ```

- [ ] Export types that consumers need
  ```typescript
  export type { ComponentNameProps } from './ComponentName.types'
  ```

- [ ] Do NOT export internal types/utilities

## 7. Code Quality Checks

- [ ] Run linter: `npm run lint`
- [ ] Fix any linting errors
- [ ] No TypeScript errors
- [ ] No console warnings in browser

## 8. Integration

- [ ] Import component in target page/component
  ```typescript
  import { ComponentName } from '@/components/recipes/ComponentName'
  ```

- [ ] Use component with proper props
- [ ] Test in actual application context
- [ ] Verify responsive behavior
- [ ] Test in different browsers (if applicable)

## 9. Documentation

- [ ] Component has Storybook stories (done in step 5)
- [ ] Complex props have JSDoc comments
- [ ] Add to README if this is a major feature
- [ ] Update architecture docs if needed

## 10. Final Verification

- [ ] All files created and follow naming convention
- [ ] All tests passing: `npm test`
- [ ] Storybook stories working: `npm run storybook`
- [ ] No accessibility violations in Storybook
- [ ] No linting errors: `npm run lint`
- [ ] TypeScript compiles without errors
- [ ] Component works in application
- [ ] Code reviewed (if working in team)

## Common Mistakes to Avoid

### Testing
- ❌ Using `getByTestId` instead of `getByRole`
- ❌ Testing implementation details
- ❌ Redundant tests that assert the same thing
- ❌ Testing library code instead of your code

### Component Structure
- ❌ Defining types inline instead of separate file
- ❌ Using relative imports instead of `@/` alias
- ❌ Not exporting through `index.ts`
- ❌ Mixing UI and Recipe components

### Styling
- ❌ Using inline styles
- ❌ Inline conditional classes instead of CVA
- ❌ Not using semantic HTML
- ❌ Forgetting responsive design

### Storybook
- ❌ Hardcoding props instead of using `args`
- ❌ Not showing all variants
- ❌ Ignoring accessibility tab violations

## Example: Creating ArticleCard

See `src/components/recipes/ArticleCard/` for a complete reference implementation that follows all these guidelines.

## Questions?

If you're unsure about any step:
1. Check the reference implementation: `ArticleCard`
2. Review `AGENTS.md` for coding conventions
3. Review `docs/architecture.md` for system understanding
4. Ask for clarification if still unclear

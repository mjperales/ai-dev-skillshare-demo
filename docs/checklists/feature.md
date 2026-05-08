# Feature Development Checklist

Use when adding a new component or feature.

## Pre-flight

- [ ] Determine location: `src/components/ui/` (shadcn) or `src/components/recipes/` (custom)
- [ ] List required props and types
- [ ] Identify all component states (default, loading, error, empty)

## Create Files

Create in `src/components/recipes/ComponentName/`:
- [ ] `ComponentName.tsx`
- [ ] `ComponentName.types.ts`
- [ ] Add JSDoc comments for all props in `ComponentName.types.ts`
- [ ] `ComponentName.test.tsx`
- [ ] `ComponentName.stories.tsx`
- [ ] `index.ts`

## Implement Component

- [ ] Import types from `.types.ts` (never inline)
- [ ] Use semantic HTML (`<article>`, `<section>`, not `<div>`)
- [ ] Use `@/` imports for all src files
- [ ] Use CVA for variants, `cn()` for conditional classes
- [ ] Export through `index.ts`

## Write Tests

- [ ] Use `getByRole` queries (NEVER `getByTestId`)
- [ ] Test: default render, optional props, user interactions, accessibility
- [ ] One test per behavior (no redundant tests)
- [ ] Run: `npm test ComponentName`
- [ ] Verify all tests pass

## Create Stories

- [ ] Use `args` pattern (never hardcode props)
- [ ] Do NOT add `argTypes` (documentation comes from JSDocs in `.types.ts`)
- [ ] Create stories: Default, all variants, edge cases
- [ ] Run: `npm run storybook`
- [ ] Verify prop descriptions appear in Storybook Controls panel
- [ ] Check Accessibility tab for violations

## Verification

Run in order:
```bash
npm run lint               # Fix all errors
npm test                   # All passing
npm run storybook          # Visual check + a11y tab
```

- [ ] No TypeScript errors
- [ ] No accessibility violations in Storybook
- [ ] Component works in application context

## Summary

**STOP**: Before marking done, summarize:
- What was added (component name, location)
- Key functionality tested
- Any accessibility considerations noted
- Residual risks or limitations (if any)

**Reference**: See `src/components/recipes/ArticleCard/` for complete example.

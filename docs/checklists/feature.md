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

Follow [docs/conventions.md](../conventions.md) for structure, styling, and import standards.

- [ ] Import types from `.types.ts`
- [ ] Export through `index.ts`

## Write Tests

Follow [docs/conventions.md](../conventions.md) for query priorities and what to test.

- [ ] Run: `npm test ComponentName`
- [ ] Verify all tests pass

## Create Stories

Follow [docs/conventions.md](../conventions.md) for story structure and args pattern.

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

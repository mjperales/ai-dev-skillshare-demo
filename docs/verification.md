# Verification

All tasks must pass these checks before marking complete. Run them in order.

## Required Commands

```bash
npm run lint       # ESLint must be clean — no errors, no warnings
npm test           # All tests must pass
npm run storybook  # Visual check + Accessibility tab must show no violations
```

## When to Run

- Before marking any task complete
- After each incremental change during a refactor
- After fixing a bug (confirm no regressions)

## What Each Check Covers

**`npm run lint`**
- ESLint rules enforced
- TypeScript type errors surfaced
- Must exit with code 0

**`npm test`**
- All Vitest unit and component tests
- No existing tests may be broken
- New behavior must have test coverage

**`npm run storybook`**
- Component renders correctly at all documented states
- Accessibility tab shows zero violations
- Controls panel shows JSDoc prop descriptions (not blank)

## Additional Commands

Use these for scoped or deeper checks:

```bash
npm test ComponentName     # Run tests for a single component
npm run test:coverage      # Confirm coverage is not reduced after changes
npm run build-storybook    # Confirm static build succeeds before release
```

## Storybook Checklist

When verifying a component story:

- [ ] Default story renders without errors
- [ ] All variant stories render correctly
- [ ] Edge case stories (long text, empty state) render correctly
- [ ] Accessibility tab shows no violations
- [ ] Controls panel shows descriptions for every prop (sourced from JSDocs)

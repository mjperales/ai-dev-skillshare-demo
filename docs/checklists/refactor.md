# Refactor Checklist

Use when improving code structure without changing behavior.

## Pre-refactor Safety

- [ ] All existing tests pass: `npm test`
- [ ] No linting errors: `npm run lint`
- [ ] Commit current working state (safety checkpoint)
- [ ] Identify exact scope: which files will change

## Plan Refactor

- [ ] Define what's changing (structure, naming, extraction)
- [ ] Ensure behavior stays identical (no feature changes)
- [ ] Identify all tests that must still pass
- [ ] List any types that will change

## Apply Refactor

- [ ] Make changes incrementally (one logical change at a time)
- [ ] Keep tests passing after each increment
- [ ] Update imports if files moved
- [ ] Update type definitions if structure changed
- [ ] Update Storybook stories if props changed

## Verify No Behavior Change

Run after each increment:
```bash
npm test                   # All original tests still pass
npm run lint               # No new errors
npm run storybook          # Visual unchanged (if UI)
```

- [ ] All existing tests pass without modification
- [ ] No new TypeScript errors
- [ ] Component behavior visually identical in Storybook
- [ ] No accessibility regressions

## Update Documentation

- [ ] Update JSDoc comments if API changed
- [ ] Update Storybook story names if needed
- [ ] Update docs/conventions.md if coding standards changed
- [ ] No updates needed to external docs

## Final Verification

```bash
npm run lint               # Clean
npm test                   # All passing
npm run test:coverage      # Coverage not reduced
npm run storybook          # Visual verification
```

- [ ] Code is cleaner/more maintainable
- [ ] No behavior changed
- [ ] Test coverage maintained or improved
- [ ] Performance not degraded

## Summary

**STOP**: Before marking done, document:
- What was refactored (specific files/components)
- Why (what improved: readability, maintainability, performance)
- Verification that behavior unchanged
- Any follow-up refactors needed

**Example**: "Extracted `formatDate` utility from `ArticleCard.tsx` to `lib/utils.ts`. All tests pass. Improves reusability. No behavior change."

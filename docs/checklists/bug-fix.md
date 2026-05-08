# Bug Fix Checklist

Use when fixing a bug in existing code.

## Understand the Bug

- [ ] Reproduce the bug reliably
- [ ] Identify affected component(s) and file(s)
- [ ] Determine root cause (not just symptom)
- [ ] Check if bug exists in other similar components

## Before Fixing

- [ ] Write a failing test that reproduces the bug
- [ ] Run: `npm test ComponentName` to confirm test fails
- [ ] Document expected vs actual behavior in test

## Apply Fix

- [ ] Make minimal change to fix root cause
- [ ] Avoid refactoring unless necessary
- [ ] Update types if props/interface changed
- [ ] Keep changes focused on the bug

## Update Tests

- [ ] Verify failing test now passes
- [ ] Add regression test if not already covered
- [ ] Ensure existing tests still pass
- [ ] Run: `npm test ComponentName`

## Verification

Run in order:
```bash
npm run lint               # No new errors introduced
npm test                   # All tests passing including new one
npm run storybook          # Visual check if UI component
```

- [ ] Bug no longer reproduces
- [ ] No regressions in related functionality
- [ ] No accessibility violations introduced
- [ ] TypeScript compiles without errors

## Summary

**STOP**: Before marking done, document:
- What was the root cause
- What changed (file names, line numbers)
- How the fix was verified
- Any residual risk or edge cases not covered

**Example**: "Fixed null reference in `ArticleCard.tsx` line 15 when `footerText` undefined. Added test for optional props. Low risk - isolated change."

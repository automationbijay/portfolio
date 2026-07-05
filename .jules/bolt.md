## 2026-04-29 - Memoization in Dashboard Charts
**Learning:** Found an opportunity to use useMemo in React to prevent recalculating array operations and sorts for UI charts that only need to recalculate when the specific list changes.
**Action:** Next time looking for optimization, verify if we have data transformations (like map, sort, reduce) happening in render body and wrap them in useMemo.
## 2026-05-20 - Inline Array Sorting in Render
**Learning:** Arrays being duplicated and sorted inside the JSX render path using `[...arr].sort()` is a common performance anti-pattern. This is especially expensive when the sort function involves object creation, like `new Date()`.
**Action:** When inspecting components, look for inline array mutations/sorts in JSX. Move these into existing `useMemo` blocks or create new ones to prevent O(N log N) work on every render.
## 2026-05-25 - Extracted Context Variables Causing Unnecessary Renders
**Learning:** React components deriving calculated UI state using `.reduce` or array `.map` inside the render function will recalculate these values every time the context provides a new state reference (e.g. `const { state } = usePortfolio()`), even if the specific values used (like `tradingHistory` and `dividendDetails`) haven't changed.
**Action:** Identify component variables that aggregate arrays or transform props and context variables, and wrap them in `useMemo` hooks with tight dependency arrays, to avoid unnecessary loop operations on every context update.

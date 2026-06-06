## 2026-04-29 - Memoization in Dashboard Charts
**Learning:** Found an opportunity to use useMemo in React to prevent recalculating array operations and sorts for UI charts that only need to recalculate when the specific list changes.
**Action:** Next time looking for optimization, verify if we have data transformations (like map, sort, reduce) happening in render body and wrap them in useMemo.
## 2026-05-20 - Inline Array Sorting in Render
**Learning:** Arrays being duplicated and sorted inside the JSX render path using `[...arr].sort()` is a common performance anti-pattern. This is especially expensive when the sort function involves object creation, like `new Date()`.
**Action:** When inspecting components, look for inline array mutations/sorts in JSX. Move these into existing `useMemo` blocks or create new ones to prevent O(N log N) work on every render.
## 2025-06-06 - Component Render Logic Memoization
**Learning:** Arrays being duplicated, sorted, mapped, or reduced inside the JSX render path using array methods like `.map()` or `.reduce()` is a common performance anti-pattern, especially if it scales linearly with data length (like mapping through hundreds of dividend entries).
**Action:** Always wrap data calculations derived from props or context in `useMemo` hooks, especially when the resulting calculations contain objects or arrays, to prevent object reallocation and expensive CPU work on every render.

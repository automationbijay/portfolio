## 2026-04-29 - Memoization in Dashboard Charts
**Learning:** Found an opportunity to use useMemo in React to prevent recalculating array operations and sorts for UI charts that only need to recalculate when the specific list changes.
**Action:** Next time looking for optimization, verify if we have data transformations (like map, sort, reduce) happening in render body and wrap them in useMemo.
## 2026-05-20 - Inline Array Sorting in Render
**Learning:** Arrays being duplicated and sorted inside the JSX render path using `[...arr].sort()` is a common performance anti-pattern. This is especially expensive when the sort function involves object creation, like `new Date()`.
**Action:** When inspecting components, look for inline array mutations/sorts in JSX. Move these into existing `useMemo` blocks or create new ones to prevent O(N log N) work on every render.
## 2026-05-22 - Avoid `new Date()` for Sorting YYYY-MM-DD Strings
**Learning:** Found multiple instances where strings representing dates in the "YYYY-MM-DD" format were being parsed with `new Date(val).getTime()` inside `Array.prototype.sort()` callbacks. Object allocation and parsing inside a sort loop are expensive.
**Action:** When dates are already in ISO or "YYYY-MM-DD" formats, use direct string comparison (e.g., `a > b ? 1 : a < b ? -1 : 0`) rather than instantiating new `Date` objects. This provides a measurable boost in environments heavily interacting with array sorts.

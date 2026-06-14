## 2026-04-29 - Memoization in Dashboard Charts
**Learning:** Found an opportunity to use useMemo in React to prevent recalculating array operations and sorts for UI charts that only need to recalculate when the specific list changes.
**Action:** Next time looking for optimization, verify if we have data transformations (like map, sort, reduce) happening in render body and wrap them in useMemo.
## 2026-05-20 - Inline Array Sorting in Render
**Learning:** Arrays being duplicated and sorted inside the JSX render path using `[...arr].sort()` is a common performance anti-pattern. This is especially expensive when the sort function involves object creation, like `new Date()`.
**Action:** When inspecting components, look for inline array mutations/sorts in JSX. Move these into existing `useMemo` blocks or create new ones to prevent O(N log N) work on every render.
## 2026-05-30 - Date Sorting
**Learning:** Parsing dates inside Array.sort is extremely slow (O(n log n) object creation). ISO 8601 dates (YYYY-MM-DD) sort correctly and extremely fast using basic string comparisons (`<`, `>`). `localeCompare` is still slower than simple comparisons. We should also gracefully handle undefined/missing dates by putting them at the end.
**Action:** Use simple string comparisons (`<`, `>`) with null checks instead of `new Date(d1).getTime() - new Date(d2).getTime()` or `localeCompare()` when sorting YYYY-MM-DD strings.

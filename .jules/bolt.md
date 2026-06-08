## 2026-04-29 - Memoization in Dashboard Charts
**Learning:** Found an opportunity to use useMemo in React to prevent recalculating array operations and sorts for UI charts that only need to recalculate when the specific list changes.
**Action:** Next time looking for optimization, verify if we have data transformations (like map, sort, reduce) happening in render body and wrap them in useMemo.
## 2026-05-20 - Inline Array Sorting in Render
**Learning:** Arrays being duplicated and sorted inside the JSX render path using `[...arr].sort()` is a common performance anti-pattern. This is especially expensive when the sort function involves object creation, like `new Date()`.
**Action:** When inspecting components, look for inline array mutations/sorts in JSX. Move these into existing `useMemo` blocks or create new ones to prevent O(N log N) work on every render.
## 2024-06-18 - Unnecessary Render Calculations in React Components
**Learning:** Found that `TradingHistoryCard` was doing potentially expensive array mapping (`.map`, `.reduce`) directly in the render body. This is a common React anti-pattern when arrays (like `dividendDetails` or `tradingHistory`) can be large.
**Action:** Use `useMemo` to cache derived states from large arrays, ensuring that calculations are only done when the underlying data changes, rather than on every render.

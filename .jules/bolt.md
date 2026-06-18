## 2026-04-29 - Memoization in Dashboard Charts
**Learning:** Found an opportunity to use useMemo in React to prevent recalculating array operations and sorts for UI charts that only need to recalculate when the specific list changes.
**Action:** Next time looking for optimization, verify if we have data transformations (like map, sort, reduce) happening in render body and wrap them in useMemo.
## 2026-05-20 - Inline Array Sorting in Render
**Learning:** Arrays being duplicated and sorted inside the JSX render path using `[...arr].sort()` is a common performance anti-pattern. This is especially expensive when the sort function involves object creation, like `new Date()`.
**Action:** When inspecting components, look for inline array mutations/sorts in JSX. Move these into existing `useMemo` blocks or create new ones to prevent O(N log N) work on every render.
## 2024-05-28 - String Comparison for Date Sorting
**Learning:** Found that sorting arrays of ISO-formatted date strings ("YYYY-MM-DD") using `new Date(a).getTime() - new Date(b).getTime()` is a significant performance anti-pattern due to object creation overhead. String comparison (`a < b`) works correctly for ISO dates and is over 10x faster.
**Action:** Always use simple string comparison (`localeCompare` or `< / >`) when sorting arrays of dates that are already in `YYYY-MM-DD` or `ISO 8601` format. Avoid instantiating `Date` objects in tight loops or sorting operations if possible.

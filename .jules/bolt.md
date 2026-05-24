## 2026-04-29 - Memoization in Dashboard Charts
**Learning:** Found an opportunity to use useMemo in React to prevent recalculating array operations and sorts for UI charts that only need to recalculate when the specific list changes.
**Action:** Next time looking for optimization, verify if we have data transformations (like map, sort, reduce) happening in render body and wrap them in useMemo.
## 2026-05-20 - Inline Array Sorting in Render
**Learning:** Arrays being duplicated and sorted inside the JSX render path using `[...arr].sort()` is a common performance anti-pattern. This is especially expensive when the sort function involves object creation, like `new Date()`.
**Action:** When inspecting components, look for inline array mutations/sorts in JSX. Move these into existing `useMemo` blocks or create new ones to prevent O(N log N) work on every render.
## 2024-05-24 - React Main Thread Blocking on Input
**Learning:** Found a performance bottleneck where `searchQuery.toLowerCase()` was being called inside an `.filter` loop during every render triggered by a keystroke. The immediate execution of synchronous array filtering causes main-thread blocking, leading to perceived UI latency.
**Action:** Use `useDeferredValue` for search queries to de-prioritize heavy list filtering rendering and always extract invariant transformations like `.toLowerCase()` outside loop iterations to reduce redundant processing.

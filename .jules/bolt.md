## 2026-04-29 - Memoization in Dashboard Charts
**Learning:** Found an opportunity to use useMemo in React to prevent recalculating array operations and sorts for UI charts that only need to recalculate when the specific list changes.
**Action:** Next time looking for optimization, verify if we have data transformations (like map, sort, reduce) happening in render body and wrap them in useMemo.
## 2026-05-20 - Inline Array Sorting in Render
**Learning:** Arrays being duplicated and sorted inside the JSX render path using `[...arr].sort()` is a common performance anti-pattern. This is especially expensive when the sort function involves object creation, like `new Date()`.
**Action:** When inspecting components, look for inline array mutations/sorts in JSX. Move these into existing `useMemo` blocks or create new ones to prevent O(N log N) work on every render.
## 2024-05-18 - Stable Keys for React List Rendering
**Learning:** Using non-stable array indices (like `idx`) as `key` props in React lists (like `.map` loops) can cause significant performance bottlenecks, especially when the list order changes (e.g., during sorting). React uses keys to match DOM elements during reconciliation, and when the key represents the index, a sort operation changes the key associated with the underlying data. This forces React to unmount and completely remount DOM elements instead of efficiently reordering them.
**Action:** Always use stable, unique identifiers (e.g., `item.scrip`, `item.id`) for the `key` prop when rendering lists of components to ensure optimal DOM node reuse.

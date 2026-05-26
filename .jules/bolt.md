## 2026-04-29 - Memoization in Dashboard Charts
**Learning:** Found an opportunity to use useMemo in React to prevent recalculating array operations and sorts for UI charts that only need to recalculate when the specific list changes.
**Action:** Next time looking for optimization, verify if we have data transformations (like map, sort, reduce) happening in render body and wrap them in useMemo.
## 2026-05-20 - Inline Array Sorting in Render
**Learning:** Arrays being duplicated and sorted inside the JSX render path using `[...arr].sort()` is a common performance anti-pattern. This is especially expensive when the sort function involves object creation, like `new Date()`.
**Action:** When inspecting components, look for inline array mutations/sorts in JSX. Move these into existing `useMemo` blocks or create new ones to prevent O(N log N) work on every render.
## 2026-05-20 - Inline Array Items in Render Loop
**Learning:** Found a performance issue where an entire card UI for array items is rendered inline within a map loop. When state updates slightly, it forces React to re-render all elements. Also found an instance where index `idx` was used as `key` instead of a stable identifier which breaks internal React tracking.
**Action:** Extract large items inside lists mapping to their own component and wrap them with `React.memo`. Always prefer stable identifiers like an ID instead of the array index for `key`. Pass dependencies with stable references by wrapping functions with `useCallback`.

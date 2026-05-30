## 2024-06-25 - React Context and Key Optimizations
**Learning:** React Context values that provide both state and actions should be strictly memoized (using `useMemo` for the value and `useCallback`/`useMemo` for actions). Unstable list keys (`idx`) in rapidly changing arrays (like `HoldingsTable` being sorted) cause full DOM node recreation.
**Action:** Next time inspecting a Context Provider, verify if the `value` prop is an inline object causing consumer re-renders. Check mapped lists for array index keys.

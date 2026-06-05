## 2024-03-24 - `TradingHistoryCard.tsx` - Avoid inline array mappings on render
**Learning:** Found a component (`TradingHistoryCard.tsx`) mapping multiple arrays (`marketMapping`, `rewardsMapping`) and iterating arrays without memoization when mapping stats categories.
**Action:** Wrapped the data manipulations inside `useMemo` specifically targeting the creation of the arrays and sections, ensuring the expensive array operations only trigger when data changes. Also learned to ensure I explicitly add inline comments when using React hooks as part of the `Bolt` boundaries.

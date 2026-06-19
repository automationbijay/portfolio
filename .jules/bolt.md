## 2024-05-19 - Expensive `Intl.NumberFormat` Instantiation
**Learning:** `new Intl.NumberFormat()` is relatively expensive to instantiate in JS/V8, and doing it inside a frequently called utility function (like `formatNumber` and `formatCurrency`) adds significant overhead during large renders (e.g., hundreds of rows in a table).
**Action:** Always cache `Intl.NumberFormat` (and similar `Intl` API objects) instances outside of formatting functions if the locale and options remain static.

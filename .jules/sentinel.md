## 2025-05-14 - Prototype Pollution in Dynamic Data Merging
**Vulnerability:** Prototype Pollution
**Learning:** External data from APIs (like LTP data) or webhook responses were being merged into application state objects using dynamic keys without validation. This could allow an attacker to inject properties like `__proto__` into the prototype of `Object`, potentially leading to Denial of Service or other security issues.
**Prevention:** Always validate or sanitize keys when performing dynamic object assignments from untrusted external sources. Use a blocklist (e.g., `__proto__`, `constructor`, `prototype`) or use `Object.create(null)` for temporary maps.

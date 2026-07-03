## 2026-02-05 - Mitigation of Prototype Pollution in Data Processing
**Vulnerability:** Prototype pollution through unsanitized keys in external data sources.
**Learning:** The application dynamically populates maps and objects from external JSON data (market LTP and webhook analysis). If these sources are compromised or return malicious keys like `__proto__`, it could lead to prototype pollution.
**Prevention:** Always sanitize keys when merging or populating objects from external/untrusted data. Use a denylist for sensitive keys like `__proto__`, `constructor`, and `prototype`.

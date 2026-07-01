# Sentinel Journal

## 2026-07-01 - [Data at Rest Leakage & Outdated Dependencies]
**Vulnerability:** Sensitive financial data (broker numbers, trading history) persisted in LocalStorage even after a "Clear Data" operation was performed. Additionally, the application used an outdated version of Axios (1.13.4) vulnerable to SSRF and prototype pollution (CVE-2025-62718).
**Learning:** In "100% Client-Side" apps, LocalStorage becomes the primary data store. If the cleanup logic doesn't evolve alongside the state schema, sensitive fragments remain in the browser, violating the app's privacy promise.
**Prevention:** 1. Maintain a centralized list of all persistent keys used by the application to ensure atomic cleanup. 2. Automate dependency audits to catch critical CVEs in core networking libraries like Axios.

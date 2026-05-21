# Sentinel's Journal

## 2026-02-03 - [Initial Audit]
**Vulnerability:** Identified high-severity vulnerabilities in `axios@1.13.4` (Prototype Pollution, SSRF) and potential URL manipulation in data source links.
**Learning:** Outdated dependencies and lack of input encoding in external links pose significant risks.
**Prevention:** Regular dependency audits and consistent use of `encodeURIComponent` for all user-supplied data in URLs.

## 2026-02-05 - [Dependency Update & Tabnabbing Protection]
**Vulnerability:** Multiple high-severity vulnerabilities in `axios` (SSRF, Prototype Pollution) and potential tabnabbing via `target="_blank"` without `rel="noopener noreferrer"`.
**Learning:** `npm audit` is essential for identifying vulnerable dependencies. Even seemingly harmless external links can be a security risk if they don't use proper `rel` attributes.
**Prevention:** Regularly run `npm audit` and ensure all external links use `rel="noopener noreferrer"`. For programmatic link opening, use `window.open(url, '_blank', 'noopener,noreferrer')`.

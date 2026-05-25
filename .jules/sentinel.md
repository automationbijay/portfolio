# Sentinel's Journal - Critical Security Learnings Only

This journal contains critical security learnings discovered during the protection of this codebase.

## 2025-02-12 - [Hardening External Links]
**Vulnerability:** Reverse Tabnabbing and URL Structure Manipulation.
**Learning:** The application opens external financial data sources in new tabs using ticker symbols as query parameters. Unsanitized symbols (e.g., containing `#` or `&`) can break the URL structure or potentially be used for phishing via `window.opener` if the destination is compromised.
**Prevention:** Always use `encodeURIComponent` for dynamic URL parameters and include `noopener,noreferrer` when using `window.open` or `target="_blank"`.

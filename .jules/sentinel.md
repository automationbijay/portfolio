# Sentinel's Journal

## 2026-06-08 - [URL Parameter Sanitization]
**Vulnerability:** Potentially malformed URLs or injection via unsanitized scrip symbols in external links.
**Learning:** Even internal data that is expected to be simple (like scrip symbols) should be encoded when used in URL construction to prevent breakage or injection.
**Prevention:** Always use `encodeURIComponent` when embedding variables into URL query strings or path segments.

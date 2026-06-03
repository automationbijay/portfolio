## 2026-06-03 - [Security Enhancement: URL Encoding & Dependency Upgrade]
**Vulnerability:** Lack of URL encoding in external data source links and outdated `axios` dependency.
**Learning:** External links constructed from user-provided or data-derived symbols (like stock tickers) should always be URL-encoded to prevent broken links or potential parameter injection. Additionally, maintaining dependencies like `axios` is crucial for defense-in-depth against known CVEs.
**Prevention:** Use `encodeURIComponent()` when constructing URLs with dynamic parameters. Regularly audit and upgrade dependencies.

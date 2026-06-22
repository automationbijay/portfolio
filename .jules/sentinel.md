## 2025-05-14 - Secured External Links and URL Encoding
**Vulnerability:** Tabnabbing risk via `window.open` and potential link manipulation/broken links due to missing URL encoding of stock symbols.
**Learning:** The application provides several exit points to external financial portals. Using `target="_blank"` or `window.open(url, '_blank')` without `rel="noopener noreferrer"` (or the third argument in `window.open`) allows external sites to potentially control the original page. Furthermore, symbols provided in user-uploaded CSVs were directly injected into URLs.
**Prevention:** Always use `noopener,noreferrer` when opening external links in new tabs. Use `encodeURIComponent()` for any user-provided data (even if it looks like a simple ticker symbol) that is used to construct URLs.

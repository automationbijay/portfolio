## 2025-05-15 - [Secure Link Opening]
**Vulnerability:** Opening external links using `window.open(url, '_blank')` without `noopener,noreferrer` allows the opened page to potentially access and manipulate the original page via `window.opener`.
**Learning:** React handles `rel="noopener noreferrer"` for `<a>` tags, but manual `window.open` calls require the third argument `'noopener,noreferrer'`.
**Prevention:** Always use `'noopener,noreferrer'` when opening external URLs in a new tab via JavaScript.

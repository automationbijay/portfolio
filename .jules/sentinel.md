## 2026-02-05 - [Secure External Navigation]
**Vulnerability:** External links opened via `window.open` were missing `noopener` and `noreferrer` protections, and company symbols used in URLs were not URL-encoded.
**Learning:** Even in client-side apps, dynamic URL generation from user data (like stock symbols) must be sanitized/encoded to prevent URL manipulation. Tabnabbing via `window.opener` is a risk when navigating to third-party market data providers.
**Prevention:** Always use `encodeURIComponent` for dynamic URL parameters and include `noopener,noreferrer` for all `window.open` calls or `rel="noopener noreferrer"` for `<a>` tags.

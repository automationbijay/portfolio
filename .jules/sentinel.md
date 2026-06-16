## 2025-05-14 - Defensive Hydration from LocalStorage
**Vulnerability:** Trusting data stored in `localStorage` without validation during application hydration.
**Learning:** Even though `localStorage` is client-side, it can be tampered with by the user or potentially manipulated via XSS. Hydrating application state (like `brokerNo` or `theme`) with unsanitized values from `localStorage` can lead to unexpected UI behavior or malformed outgoing requests (e.g., incorrect TMS URLs).
**Prevention:** Always treat `localStorage` as untrusted input. Validate types, ranges, and allowed values during the hydration phase in React contexts.

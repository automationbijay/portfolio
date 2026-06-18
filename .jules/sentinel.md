## 2026-06-18 - [PII Sanitization & Defensive Requesting]
**Vulnerability:** Exposure of sensitive Demat numbers in local storage and lack of request timeouts for external APIs.
**Learning:** Even client-side applications should sanitize data before persistence to follow the principle of least privilege. Trusting external APIs to always respond quickly can lead to UI hangs or resource exhaustion.
**Prevention:** Filter out sensitive fields (like Demat numbers) before saving to local storage. Always implement timeouts using `axios` config or `AbortController` for `fetch` calls.

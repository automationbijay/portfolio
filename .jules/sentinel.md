## 2025-05-15 - [HTTPS Enforcement for Webhooks]
**Vulnerability:** Sensitive financial data (Meroshare exports) could be sent over unencrypted HTTP if the `VITE_WEBHOOK_URL` was misconfigured to a non-HTTPS endpoint.
**Learning:** In applications where users configure their own backend/webhook endpoints via environment variables, it's critical to enforce secure protocols (HTTPS) within the client-side code before transmitting sensitive data.
**Prevention:** Always validate that external endpoints for sensitive data transmission use secure protocols and valid URL formats.

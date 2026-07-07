# Sentinel Journal - Security Learnings

## 2025-05-14 - [Input Validation and Prototype Pollution]
**Vulnerability:** External market data (LTP) and local storage preferences were used to populate objects and construct URLs without validation or sanitization.
**Learning:** Even simple client-side applications that process external data are susceptible to prototype pollution and URL injection if keys and values are not properly checked.
**Prevention:** Always validate external data against a whitelist and use `encodeURIComponent` when embedding dynamic values into URLs.

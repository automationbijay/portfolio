## 2025-05-15 - [URL Injection Prevention in Data Sources]
**Vulnerability:** Scrip symbols from user-provided CSVs were interpolated directly into external data source URLs without encoding.
**Learning:** Even internal-looking identifiers like stock symbols should be treated as untrusted input if they originate from user-uploaded files (CSVs). Special characters like `&` or `#` can break URL structures or inject parameters.
**Prevention:** Always use `encodeURIComponent()` when constructing URLs with dynamic data, regardless of the expected format of that data.

## 2025-02-12 - [Sensitive Data Exposure in Repository]
**Vulnerability:** Personal financial data (CSV files containing Demat numbers, transaction history, and stock holdings) was committed to the public/shared repository.
**Learning:** Even in "privacy-focused" apps, developers might accidentally commit local test data if it's not explicitly ignored early in the project lifecycle.
**Prevention:** Always include `*.csv`, `*.xlsx`, and `.env*` in the initial `.gitignore` and use template files (e.g., `.env.example`, `data.example.csv`) for demonstration.

## 2025-02-12 - [Dependency Vulnerabilities in Axios]
**Vulnerability:** Older versions of axios (1.13.4) are susceptible to multiple vulnerabilities including SSRF bypass and CRLF injection.
**Learning:** Standard libraries like axios frequently release security patches that address vulnerabilities in their underlying dependency chain (like `follow-redirects`).
**Prevention:** Regularly run `npm audit` and keep core networking libraries updated to the latest stable versions.

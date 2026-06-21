## 2026-02-04 - [PII Leak: Meroshare/TMS Data Exports]
**Vulnerability:** Sensitive financial data (CSV/XLSX exports) containing Demat numbers and trade history were accidentally committed to the repository root.
**Learning:** Investors using this tool are likely to export data from Meroshare/TMS into the project root for local analysis, which can easily lead to accidental commits if not specifically ignored.
**Prevention:** Updated `.gitignore` to globally ignore `*.csv` and `*.xlsx` files, as these are common export formats for financial data in this context.

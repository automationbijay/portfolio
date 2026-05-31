## 2025-05-14 - PII Leak via Sample Data Files
**Vulnerability:** Several raw Meroshare export files (CSV and XLSX) were found in the root directory. These files contained actual PII, specifically BOIDs (Beneficiary Owner Identification Numbers), and comprehensive personal financial transaction histories of investors.

**Learning:** Realistic sample data was likely used for local development and debugging of the portfolio analysis logic. These files were inadvertently committed to the repository, representing a significant privacy breach and security risk as they exposed sensitive financial data in plain text.

**Prevention:** Strictly enforce the exclusion of data export formats (.csv, .xlsx) in `.gitignore`. If sample data is required for testing, it must be thoroughly anonymized/obfuscated and placed in a designated `tests/fixtures` or `samples/` directory, never in the root. Pre-commit hooks should be used to scan for potential PII or large data files before they are committed.

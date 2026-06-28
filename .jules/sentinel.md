# Sentinel's Journal - Security Learnings

## 2025-05-22 - [Sensitive Data Exposure in Repository]
**Vulnerability:** Personal financial data (Meroshare exports, transaction history, WACC reports) were found tracked and committed in the repository.
**Learning:** Development testing data or sample data used during implementation was accidentally committed. This exposes sensitive user information and financial details if the repository is shared or public.
**Prevention:** Always add data export formats (e.g., `.csv`, `.xlsx`, `.json` logs) to `.gitignore` early in the project. Use sanitized, synthetic data for testing instead of real user exports.

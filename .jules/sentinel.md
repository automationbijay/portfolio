# Sentinel's Journal

## 2025-05-14 - Sentinel Initialized
Started security audit of the Portfolio Analyzer codebase.

## 2025-05-14 - Incomplete Data Wipe Vulnerability
**Vulnerability:** The "Clear Application Data" function failed to remove sensitive `localStorage` keys like `portfolioBrokerNo` and `portfolioTradingHistory`.
**Learning:** Even with a "Privacy Focused" app, it's easy to miss secondary data stores when implementing a "wipe" feature. This can lead to sensitive financial data being left on shared devices.
**Prevention:** Always maintain a centralized manifest of all persistent keys used by the application and ensure the clear function iterates or explicitly removes every key in that manifest.

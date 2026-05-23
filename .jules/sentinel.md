# Sentinel's Journal - Critical Security Learnings

## 2025-05-13 - [Insecure window.open Configuration]
**Vulnerability:** External links opened via \`window.open\` without \`noopener\` can lead to reverse tabnabbing attacks, where the newly opened page can control the original window using \`window.opener\`.
**Learning:** Even internal-looking navigation to data providers can be risky if those providers are ever compromised or if their links are spoofed.
**Prevention:** Always use \`noopener,noreferrer\` when using \`window.open\` with \`_blank\`.

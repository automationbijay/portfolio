## 2025-05-22 - [Dependency Security & Resource Management]
**Vulnerability:** Multiple vulnerabilities in outdated `axios` (^1.13.4) and lack of request timeouts.
**Learning:** Outdated network libraries can expose the application to SSRF, prototype pollution, and header injection. Additionally, missing timeouts on API calls can lead to resource exhaustion and poor user experience in case of network or server issues.
**Prevention:** Regularly audit dependencies using `npm audit` and always configure reasonable timeouts for external API requests to ensure application resilience.

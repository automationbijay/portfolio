## 2023-10-25 - Code splitting in a React Vite project
**Learning:** Large React view components imported synchronously can bloat the main bundle size. The `vite build` process generated a chunk exceeding 700KB.
**Action:** Use `React.lazy` and `React.Suspense` to code-split routes (Dashboard, Portfolio, etc.), significantly reducing the main bundle size (to ~300KB) and improving TTI.

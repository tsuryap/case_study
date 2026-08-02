# Claims Dashboard — Senior UI Case Study

A working prototype for the ABC Insurance claims-adjudication case study: a
20,000-record data grid with server-style pagination and client-side
virtualization, role-based access control, and a large-document workspace
that simulates streaming a 1.5GB file via range requests and background jobs.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173) or in github pages https://tsuryap.github.io/case_study/

## Project structure

```
src/
  main.jsx                 entry point
  App.jsx                  composes the context providers
  index.css                global styles

  context/
    RBACContext.jsx         role + permissions (shell-level)
    ToastContext.jsx        cross-cutting UI feedback (shell-level)
    GridContext.jsx         grid query state: page, search, results
    DocumentContext.jsx     which document is open in the workspace

  data/
    constants.js             shared config (page size, role permissions, etc.)
    mockData.js               stand-in "backend" — generates/filters the 20k dataset

  components/
    Sidebar.jsx / TopBar.jsx / StatCards.jsx    shell UI (Figma layout)
    CustomerGrid.jsx                             the virtualized data grid
    Row.jsx / ActionBtn.jsx / Pagination.jsx     grid building blocks
    DocumentWorkspace.jsx / OpBtn.jsx            the large-document viewer
    Dashboard.jsx                                 composes the page
```

## What's real vs. simulated

- **Real**: the context architecture, the manual virtualization (windowing)
  math over the loaded page, the RBAC gating pattern, the component/module
  boundaries.
- **Simulated** (would be swapped for real API calls in production):
  `mockData.js` generates rows in-memory instead of calling a `/customers`
  endpoint; document "streaming" is a `setInterval` progress fill instead of
  real HTTP range requests; split/merge/comment "jobs" resolve after a fixed
  delay instead of polling a backend job queue.

## Key design decisions (see the full write-up for detail)

- **Grid**: server-side pagination (500 rows/page = 40 pages) + client-side
  virtualization of the loaded page, not "load all 20k and virtualize" and
  not infinite scroll.
- **RBAC**: enforced conceptually on the backend; the frontend's `perms`
  object only hides/disables — it's UX, not security.
- **Documents**: page-by-page progressive loading, mutations run as
  versioned backend jobs rather than client-side processing of a 1.5GB file.
- **State management**: Context API, split into four contexts along module
  boundaries (RBAC, Toast, Grid, Document) specifically so unrelated state
  changes don't cause cross-module re-renders.

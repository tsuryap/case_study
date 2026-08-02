export const TOTAL_RECORDS = 20000;
export const PAGE_SIZE = 500; // server-side page size — 20,000 / 500 = 40 pages
export const TOTAL_PAGES = TOTAL_RECORDS / PAGE_SIZE;
export const ROW_HEIGHT = 52;
export const VIEWPORT_ROWS = 8; // visible rows in the virtualized window
export const BUFFER = 4; // extra rows rendered above/below the viewport

export const ROLES = {
  Admin: { edit: true, assign: true, delete: true },
  Adjuster: { edit: true, assign: true, delete: false },
  Viewer: { edit: false, assign: false, delete: false },
};

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useGrid } from "../context/GridContext.jsx";
import { PAGE_SIZE, TOTAL_PAGES } from "../data/constants.js";

function navBtn(active) {
  return {
    width: 28,
    height: 28,
    borderRadius: 7,
    border: "1px solid #EEF0F4",
    background: active ? "#7C5CFC" : "#fff",
    color: active ? "#fff" : "#4B5563",
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer",
  };
}

export default function Pagination() {
  const { page, setPage } = useGrid();
  const pages = [1, 2, 3, 4];

  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 14 }}>
      <div style={{ fontSize: 12, color: "#9CA3AF" }}>
        Page {page} of {TOTAL_PAGES} &middot; {PAGE_SIZE} records/page
      </div>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        <button onClick={() => setPage(Math.max(1, page - 1))} style={navBtn()}>
          <ChevronLeft size={14} />
        </button>
        {pages.map((p) => (
          <button key={p} onClick={() => setPage(p)} style={navBtn(page === p)}>
            {p}
          </button>
        ))}
        <span style={{ padding: "0 4px", color: "#9CA3AF" }}>…</span>
        <button onClick={() => setPage(TOTAL_PAGES)} style={navBtn(page === TOTAL_PAGES)}>
          {TOTAL_PAGES}
        </button>
        <button onClick={() => setPage(Math.min(TOTAL_PAGES, page + 1))} style={navBtn()}>
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}

import React, { useState, useRef, useEffect, useCallback } from "react";
import { Search } from "lucide-react";
import { useGrid } from "../context/GridContext.jsx";
import { TOTAL_RECORDS, PAGE_SIZE, ROW_HEIGHT, VIEWPORT_ROWS, BUFFER } from "../data/constants.js";
import Row from "./Row.jsx";
import Pagination from "./Pagination.jsx";

// Manual windowing over the loaded page: regardless of PAGE_SIZE,
// only ~16 <Row> components ever exist in the DOM. This is the
// client-side virtualization layer sitting on top of GridContext's
// server-side pagination — the two techniques solve different
// problems (DOM cost vs. network/query cost) and are used together.
export default function CustomerGrid() {
  const { page, search, setSearch, pageRows } = useGrid();
  const [scrollTop, setScrollTop] = useState(0);
  const scrollRef = useRef(null);

  const totalHeight = pageRows.length * ROW_HEIGHT;
  const firstVisible = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - BUFFER);
  const lastVisible = Math.min(pageRows.length, firstVisible + VIEWPORT_ROWS + BUFFER * 2);
  const visibleRows = pageRows.slice(firstVisible, lastVisible);
  const offsetY = firstVisible * ROW_HEIGHT;

  const onScroll = useCallback((e) => setScrollTop(e.target.scrollTop), []);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    setScrollTop(0);
  }, [page, search]);

  return (
    <div style={{ background: "#fff", borderRadius: 16, padding: "20px 24px", flex: 1, display: "flex", flexDirection: "column", minHeight: 0, boxShadow: "0 1px 2px rgba(16,24,40,0.04)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 17, fontWeight: 700 }}>All Customers</div>
          <div style={{ fontSize: 12.5, color: "#7C5CFC", fontWeight: 600, marginTop: 2 }}>
            {search.trim()
              ? `${pageRows.length.toLocaleString()} matches on this page`
              : `Showing ${((page - 1) * PAGE_SIZE + 1).toLocaleString()}–${Math.min(page * PAGE_SIZE, TOTAL_RECORDS).toLocaleString()} of ${TOTAL_RECORDS.toLocaleString()}`}
            {" "}&middot; server-paginated
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#F3F4F6", borderRadius: 10, padding: "7px 12px" }}>
          <Search size={14} color="#9CA3AF" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search this page..."
            style={{ border: "none", background: "transparent", outline: "none", fontSize: 13, width: 140 }}
          />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1.2fr 1.6fr 1.2fr 0.9fr 1fr", padding: "0 12px 10px", borderBottom: "1px solid #EEF0F4", fontSize: 12, color: "#9CA3AF", fontWeight: 600 }}>
        <div>Customer Name</div>
        <div>Company</div>
        <div>Phone Number</div>
        <div>Email</div>
        <div>Country</div>
        <div>Status</div>
        <div>Actions</div>
      </div>

      <div ref={scrollRef} onScroll={onScroll} style={{ flex: 1, overflowY: "auto", position: "relative", minHeight: 0 }}>
        <div style={{ height: totalHeight, position: "relative" }}>
          <div style={{ position: "absolute", top: offsetY, left: 0, right: 0 }}>
            {visibleRows.map((r) => (
              <Row key={r.id} row={r} />
            ))}
          </div>
        </div>
      </div>

      <Pagination />
    </div>
  );
}

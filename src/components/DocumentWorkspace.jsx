import React, { useState, useEffect } from "react";
import { X, Scissors, Combine, MessageSquare, Trash2, Loader2 } from "lucide-react";
import { useDocument } from "../context/DocumentContext.jsx";
import { useRBAC } from "../context/RBACContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import OpBtn from "./OpBtn.jsx";

// Simulates the row -> 1.5GB document flow: an instant shell,
// progressive/chunked "streaming" (page 1 renders long before the
// whole document would finish loading), and page-level ops that
// run as backend jobs rather than blocking the UI thread.
export default function DocumentWorkspace() {
  const { openDoc: row, closeDocument } = useDocument();
  const { perms } = useRBAC();
  const { showToast } = useToast();
  const [loaded, setLoaded] = useState(0);
  const [pageNum, setPageNum] = useState(1);
  const [job, setJob] = useState(null);

  useEffect(() => {
    setLoaded(0);
    let n = 0;
    const t = setInterval(() => {
      n++;
      setLoaded(Math.min(100, Math.round((n / 20) * 100)));
      if (n >= 20) clearInterval(t);
    }, 90);
    return () => clearInterval(t);
  }, [row.id]);

  const runJob = (name, allowed) => {
    if (!allowed) {
      showToast("Not permitted for your role");
      return;
    }
    setJob(name);
    setTimeout(() => {
      setJob(null);
      showToast(`${name} committed — new document version created`);
    }, 1400);
  };

  const firstPageReady = loaded >= 15; // page 1 renders long before full doc streams in

  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(17,24,39,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999 }}
      onClick={closeDocument}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ width: "min(920px, 92vw)", height: "min(600px, 88vh)", background: "#fff", borderRadius: 16, display: "flex", flexDirection: "column", overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 18px", borderBottom: "1px solid #EEF0F4" }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{row.name} — Claim Document</div>
            <div style={{ fontSize: 11.5, color: "#9CA3AF" }}>
              {(row.documentSizeMB / 1024).toFixed(2)} GB &middot; {loaded < 100 ? `streaming ${loaded}%` : "fully loaded"}
            </div>
          </div>
          <button onClick={closeDocument} style={{ border: "none", background: "#F3F4F6", borderRadius: 8, width: 30, height: 30, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <X size={15} />
          </button>
        </div>

        {loaded < 100 && (
          <div style={{ height: 3, background: "#EEF0F4" }}>
            <div style={{ height: "100%", width: `${loaded}%`, background: "#7C5CFC", transition: "width 0.09s linear" }} />
          </div>
        )}

        <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
          <div style={{ width: 220, borderRight: "1px solid #EEF0F4", padding: 12, overflowY: "auto" }}>
            {!firstPageReady
              ? Array.from({ length: 5 }, (_, i) => <div key={i} style={{ height: 70, borderRadius: 8, marginBottom: 8, background: "#F3F4F6" }} />)
              : Array.from({ length: 6 }, (_, i) => i + 1).map((p) => (
                  <div
                    key={p}
                    onClick={() => setPageNum(p)}
                    style={{
                      height: 70,
                      borderRadius: 8,
                      marginBottom: 8,
                      border: pageNum === p ? "2px solid #7C5CFC" : "1px solid #EEF0F4",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 11,
                      color: "#9CA3AF",
                      cursor: "pointer",
                    }}
                  >
                    Page {p}
                  </div>
                ))}
          </div>

          <div style={{ flex: 1, padding: 20, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#FAFAFB" }}>
            {!firstPageReady ? (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, color: "#9CA3AF" }}>
                <Loader2 size={26} className="spin" />
                <div style={{ fontSize: 12.5 }}>Loading page 1 (range request)…</div>
              </div>
            ) : (
              <div style={{ width: "80%", height: "88%", background: "#fff", border: "1px solid #EEF0F4", borderRadius: 8, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", padding: 24, fontSize: 12, color: "#374151", overflowY: "auto" }}>
                <div style={{ fontWeight: 700, marginBottom: 8 }}>Claim Document — Page {pageNum}</div>
                <div style={{ color: "#9CA3AF", lineHeight: 1.7 }}>
                  Rendered from a byte-range fetch scoped to this page only. Neighboring pages are prefetched in the background; far pages are evicted from memory (LRU) as you scroll.
                </div>
              </div>
            )}
          </div>

          <div style={{ width: 200, borderLeft: "1px solid #EEF0F4", padding: 14, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: "#9CA3AF", marginBottom: 2 }}>DOCUMENT OPS</div>
            <OpBtn icon={Scissors} label="Split" busy={job === "Split"} onClick={() => runJob("Split", perms.edit)} />
            <OpBtn icon={Combine} label="Merge" busy={job === "Merge"} onClick={() => runJob("Merge", perms.edit)} />
            <OpBtn icon={MessageSquare} label="Comment" busy={job === "Comment"} onClick={() => runJob("Comment", true)} />
            <OpBtn icon={Trash2} label="Delete page" danger busy={job === "Delete page"} onClick={() => runJob("Delete page", perms.delete)} />
            <div style={{ fontSize: 10.5, color: "#C4C7CE", marginTop: 8, lineHeight: 1.5 }}>
              Ops run as backend jobs (queued → processing → committed) and version the document — the client never processes the file itself.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

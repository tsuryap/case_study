import React from "react";
import { Loader2 } from "lucide-react";

export default function OpBtn({ icon: Icon, label, onClick, busy, danger }) {
  return (
    <button
      onClick={onClick}
      disabled={busy}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "9px 10px",
        borderRadius: 9,
        border: "1px solid #EEF0F4",
        background: "#fff",
        cursor: busy ? "default" : "pointer",
        fontSize: 12.5,
        fontWeight: 600,
        color: danger ? "#EF4444" : "#374151",
      }}
    >
      {busy ? <Loader2 size={14} className="spin" /> : <Icon size={14} />}
      {busy ? "Processing…" : label}
    </button>
  );
}

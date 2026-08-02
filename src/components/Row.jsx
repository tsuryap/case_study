import React, { useState } from "react";
import { Pencil, UserPlus, Trash2 } from "lucide-react";
import { useRBAC } from "../context/RBACContext.jsx";
import { useDocument } from "../context/DocumentContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { ROW_HEIGHT } from "../data/constants.js";
import ActionBtn from "./ActionBtn.jsx";

export default function Row({ row }) {
  const { perms } = useRBAC();
  const { openDocument } = useDocument();
  const { showToast } = useToast();
  const [hover, setHover] = useState(false);

  const guarded = (allowed, msg) => (e) => {
    e.stopPropagation();
    showToast(allowed ? msg : "Not permitted for your role");
  };

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => openDocument(row)}
      style={{
        display: "grid",
        gridTemplateColumns: "1.4fr 1fr 1.2fr 1.6fr 1.2fr 0.9fr 1fr",
        alignItems: "center",
        height: ROW_HEIGHT,
        padding: "0 12px",
        borderBottom: "1px solid #F3F4F6",
        background: hover ? "#FAFAFF" : "transparent",
        cursor: "pointer",
        fontSize: 13,
      }}
    >
      <div style={{ fontWeight: 600 }}>{row.name}</div>
      <div style={{ color: "#6B7280" }}>{row.company}</div>
      <div style={{ color: "#6B7280" }}>{row.phone}</div>
      <div style={{ color: "#6B7280" }}>{row.email}</div>
      <div style={{ color: "#6B7280" }}>{row.country}</div>
      <div>
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            padding: "3px 10px",
            borderRadius: 20,
            background: row.status === "Active" ? "#E8F9EE" : "#FDECEC",
            color: row.status === "Active" ? "#16A34A" : "#EF4444",
          }}
        >
          {row.status}
        </span>
      </div>
      <div style={{ display: "flex", gap: 6 }}>
        <ActionBtn icon={Pencil} allowed={perms.edit} onClick={guarded(perms.edit, `Editing ${row.name}`)} />
        <ActionBtn icon={UserPlus} allowed={perms.assign} onClick={guarded(perms.assign, `Assigned ${row.name} (optimistic)`)} />
        <ActionBtn icon={Trash2} allowed={perms.delete} onClick={guarded(perms.delete, `Delete confirmed for ${row.name}`)} />
      </div>
    </div>
  );
}

import React from "react";
import { Search } from "lucide-react";
import { useRBAC } from "../context/RBACContext.jsx";
import { ROLES } from "../data/constants.js";

export default function TopBar() {
  const { role, setRole } = useRBAC();

  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
      <div style={{ fontSize: 22, fontWeight: 700 }}>
        Hello<span>👋</span>
      </div>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <div
          title="RBAC demo — pulled from RBACContext, read by every row action"
          style={{ display: "flex", alignItems: "center", gap: 6, background: "#F3F4F6", borderRadius: 10, padding: "6px 6px" }}
        >
          {Object.keys(ROLES).map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              style={{
                border: "none",
                cursor: "pointer",
                fontSize: 12,
                fontWeight: 600,
                padding: "6px 10px",
                borderRadius: 7,
                background: role === r ? "#7C5CFC" : "transparent",
                color: role === r ? "#fff" : "#6B7280",
              }}
            >
              {r}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#F3F4F6", borderRadius: 10, padding: "9px 14px" }}>
          <Search size={14} color="#9CA3AF" />
          <input placeholder="Search" style={{ border: "none", background: "transparent", outline: "none", fontSize: 13, width: 110 }} />
        </div>
      </div>
    </div>
  );
}

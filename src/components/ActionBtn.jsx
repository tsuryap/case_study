import React from "react";
import { Lock } from "lucide-react";

export default function ActionBtn({ icon: Icon, allowed, onClick }) {
  return (
    <button
      onClick={onClick}
      title={allowed ? undefined : "Not permitted for your role"}
      style={{
        width: 26,
        height: 26,
        borderRadius: 7,
        border: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: allowed ? "#F3F4F6" : "#F9FAFB",
        color: allowed ? "#4B5563" : "#D1D5DB",
        cursor: allowed ? "pointer" : "not-allowed",
      }}
    >
      {allowed ? <Icon size={13} /> : <Lock size={12} />}
    </button>
  );
}

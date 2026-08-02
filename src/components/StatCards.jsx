import React from "react";
import { Users, UserPlus, FileText } from "lucide-react";

const CARDS = [
  { icon: Users, label: "Total Customers", value: "5,423", delta: "+16% this month", up: true },
  { icon: UserPlus, label: "Members", value: "1,893", delta: "-1% this month", up: false },
  { icon: FileText, label: "Active Now", value: "189", delta: null, up: true },
];

export default function StatCards() {
  return (
    <div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
      {CARDS.map((c) => (
        <div
          key={c.label}
          style={{ flex: 1, background: "#fff", borderRadius: 14, padding: "16px 20px", display: "flex", alignItems: "center", gap: 14, boxShadow: "0 1px 2px rgba(16,24,40,0.04)" }}
        >
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#E8F9EE", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <c.icon size={20} color="#16A34A" />
          </div>
          <div>
            <div style={{ fontSize: 12, color: "#9CA3AF" }}>{c.label}</div>
            <div style={{ fontSize: 20, fontWeight: 700 }}>{c.value}</div>
            {c.delta && (
              <div style={{ fontSize: 11, color: c.up ? "#16A34A" : "#EF4444", fontWeight: 600 }}>
                {c.up ? "↑" : "↓"} {c.delta}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

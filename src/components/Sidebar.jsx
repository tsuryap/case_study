import React from "react";
import { LayoutGrid, Package, Users, Wallet, Megaphone, HelpCircle, ChevronRight, ShieldCheck } from "lucide-react";

const NAV_ITEMS = [
  { icon: LayoutGrid, label: "Dashboard" },
  { icon: Package, label: "Product" },
  { icon: Users, label: "Customers", active: true },
  { icon: Wallet, label: "Income" },
  { icon: Megaphone, label: "Promote" },
  { icon: HelpCircle, label: "Help" },
];

export default function Sidebar() {
  return (
    <div style={{ width: 240, background: "#fff", borderRight: "1px solid #EEF0F4", padding: "24px 16px", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 8px", marginBottom: 28, fontWeight: 800, fontSize: 18 }}>
        <ShieldCheck size={22} color="#7C5CFC" /> Dashboard
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {NAV_ITEMS.map(({ icon: Icon, label, active }) => (
          <div
            key={label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "11px 14px",
              borderRadius: 10,
              background: active ? "#7C5CFC" : "transparent",
              color: active ? "#fff" : "#6B7280",
              fontWeight: active ? 600 : 500,
              cursor: "pointer",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Icon size={17} /> {label}
            </div>
            <ChevronRight size={14} style={{ opacity: 0.6 }} />
          </div>
        ))}
      </div>

      <div style={{ marginTop: "auto", background: "linear-gradient(135deg,#7C5CFC,#5B3FE0)", borderRadius: 14, padding: 18, textAlign: "center", color: "#fff" }}>
        <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 10 }}>Upgrade to PRO to get access all Features!</div>
        <div style={{ background: "#fff", color: "#5B3FE0", fontWeight: 700, fontSize: 12.5, padding: "9px 0", borderRadius: 8 }}>Get Pro Now!</div>
      </div>
    </div>
  );
}

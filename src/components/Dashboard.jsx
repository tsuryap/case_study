import React from "react";
import { useDocument } from "../context/DocumentContext.jsx";
import TopBar from "./TopBar.jsx";
import StatCards from "./StatCards.jsx";
import CustomerGrid from "./CustomerGrid.jsx";
import DocumentWorkspace from "./DocumentWorkspace.jsx";

export default function Dashboard() {
  const { openDoc } = useDocument();

  return (
    <div style={{ display: "flex", height: "100%", minHeight: 640, fontSize: 14, position: "relative" }}>
      <div style={{ flex: 1, padding: "28px 32px", overflow: "hidden", display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar />
        <StatCards />
        <CustomerGrid />
      </div>
      {openDoc && <DocumentWorkspace />}
    </div>
  );
}
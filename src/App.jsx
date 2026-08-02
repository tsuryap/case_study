import React from "react";
import { RBACProvider } from "./context/RBACContext.jsx";
import { ToastProvider } from "./context/ToastContext.jsx";
import { GridProvider } from "./context/GridContext.jsx";
import { DocumentProvider } from "./context/DocumentContext.jsx";
import Dashboard from "./components/Dashboard.jsx";

// Provider order mirrors the module boundaries from the design doc:
// RBAC + Toast are shell-level (available everywhere), Grid and
// Document are independent feature modules underneath.
export default function App() {
  return (
    <RBACProvider>
      <ToastProvider>
        <GridProvider>
          <DocumentProvider>
            <Dashboard />
          </DocumentProvider>
        </GridProvider>
      </ToastProvider>
    </RBACProvider>
  );
}

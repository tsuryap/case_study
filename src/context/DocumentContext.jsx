import React, { createContext, useContext, useState, useMemo } from "react";

// Tracks which document (if any) is open in the workspace overlay.
// Deliberately separate from GridContext: opening/closing a
// document must never re-render the 20k-row grid, and grid paging
// must never re-render the document workspace.
const DocumentContext = createContext(null);

export function DocumentProvider({ children }) {
  const [openDoc, setOpenDoc] = useState(null);

  const value = useMemo(
    () => ({
      openDoc,
      openDocument: (row) => setOpenDoc(row),
      closeDocument: () => setOpenDoc(null),
    }),
    [openDoc]
  );

  return <DocumentContext.Provider value={value}>{children}</DocumentContext.Provider>;
}

export function useDocument() {
  const ctx = useContext(DocumentContext);
  if (!ctx) throw new Error("useDocument must be used within DocumentProvider");
  return ctx;
}

import React, { createContext, useContext, useState, useMemo } from "react";
import { ROLES } from "../data/constants.js";

// Provided once at the shell (see App.jsx). Any component that
// needs to know "can the current user do X" reads from here rather
// than receiving perms as a prop. This is a UX convenience only —
// the backend re-checks every mutating request regardless of what
// the frontend allows or hides.
const RBACContext = createContext(null);

export function RBACProvider({ children }) {
  const [role, setRole] = useState("Admin");
  const value = useMemo(() => ({ role, setRole, perms: ROLES[role] }), [role]);
  return <RBACContext.Provider value={value}>{children}</RBACContext.Provider>;
}

export function useRBAC() {
  const ctx = useContext(RBACContext);
  if (!ctx) throw new Error("useRBAC must be used within RBACProvider");
  return ctx;
}

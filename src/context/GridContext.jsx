import React, { createContext, useContext, useReducer, useMemo } from "react";
import { fetchCustomerPage } from "../data/mockData.js";
import { PAGE_SIZE } from "../data/constants.js";

// Owns the grid's query state (page + search) and the "server
// response" for that query. This is the one place a real app would
// swap in a query/cache library (e.g. TanStack Query) for request
// de-duplication and background refetch — no consumer below would
// need to change.
const GridContext = createContext(null);

function gridReducer(state, action) {
  switch (action.type) {
    case "SET_PAGE":
      return { ...state, page: action.page };
    case "SET_SEARCH":
      // Search always resets to page 1 — encoding that invariant
      // here means no consumer can forget to do it.
      return { ...state, search: action.search, page: 1 };
    default:
      return state;
  }
}

export function GridProvider({ children }) {
  const [state, dispatch] = useReducer(gridReducer, { page: 1, search: "" });

  const pageRows = useMemo(
    () => fetchCustomerPage({ page: state.page, search: state.search, pageSize: PAGE_SIZE }),
    [state.page, state.search]
  );

  const value = useMemo(
    () => ({
      page: state.page,
      search: state.search,
      pageRows,
      setPage: (page) => dispatch({ type: "SET_PAGE", page }),
      setSearch: (search) => dispatch({ type: "SET_SEARCH", search }),
    }),
    [state, pageRows]
  );

  return <GridContext.Provider value={value}>{children}</GridContext.Provider>;
}

export function useGrid() {
  const ctx = useContext(GridContext);
  if (!ctx) throw new Error("useGrid must be used within GridProvider");
  return ctx;
}

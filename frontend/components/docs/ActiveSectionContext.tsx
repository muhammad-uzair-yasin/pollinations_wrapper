"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";

const ActiveSectionContext = createContext<{
  activeId: string;
  setActiveId: (id: string) => void;
}>({ activeId: "introduction", setActiveId: () => {} });

export function useActiveSection() {
  return useContext(ActiveSectionContext);
}

export function ActiveSectionProvider({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState("introduction");
  return (
    <ActiveSectionContext.Provider value={{ activeId, setActiveId }}>
      {children}
    </ActiveSectionContext.Provider>
  );
}

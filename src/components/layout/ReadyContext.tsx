"use client";

import { createContext, useContext, useMemo, useState } from "react";

type Ctx = { ready: boolean; setReady: (v: boolean) => void };
const ReadyContext = createContext<Ctx>({ ready: false, setReady: () => {} });

export function ReadyProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const value = useMemo(() => ({ ready, setReady }), [ready]);
  return <ReadyContext.Provider value={value}>{children}</ReadyContext.Provider>;
}

export const useReady = () => useContext(ReadyContext);

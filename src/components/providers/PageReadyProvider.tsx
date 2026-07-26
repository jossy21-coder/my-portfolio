"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type PageReadyContextValue = {
  ready: boolean;
  markReady: () => void;
};

const PageReadyContext = createContext<PageReadyContextValue | null>(null);

export function PageReadyProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);

  const markReady = useCallback(() => {
    setReady(true);
  }, []);

  const value = useMemo(
    () => ({ ready, markReady }),
    [ready, markReady],
  );

  return (
    <PageReadyContext.Provider value={value}>{children}</PageReadyContext.Provider>
  );
}

export function usePageReady() {
  const ctx = useContext(PageReadyContext);
  if (!ctx) {
    throw new Error("usePageReady must be used within PageReadyProvider");
  }
  return ctx;
}

/** Mount page content only after the loader finishes so entrance animations can play. */
export function PageReadyGate({ children }: { children: ReactNode }) {
  const { ready } = usePageReady();

  if (!ready) {
    return <div className="min-h-dvh" aria-hidden />;
  }

  return <div key="page-ready">{children}</div>;
}

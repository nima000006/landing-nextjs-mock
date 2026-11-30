// components/goftino/goftino-provider.tsx
"use client";

import Script from "next/script";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { GoftinoAPI, GoftinoUser, GoftinoWidgetOptions } from "./types";
import { isGoftinoActive } from "./isActive";

interface GoftinoContextValue {
  isReady: boolean;
  isActive: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  destroy: () => void;
  setUser: (user: GoftinoUser) => void;
  setWidget: (options: GoftinoWidgetOptions) => void;
  sendMessage: (text: string) => void;
  setUserId: (id: string, cb?: (res: { status: "success" | "error" }) => void) => void;
  unsetUserId: () => void;
  getUserId: () => string | null;
}

const GoftinoContext = createContext<GoftinoContextValue | null>(null);

export function useGoftino(): GoftinoContextValue {
  const ctx = useContext(GoftinoContext);
  if (!ctx) {
    throw new Error("useGoftino must be used within a GoftinoProvider");
  }
  return ctx;
}

interface GoftinoProviderProps {
  goftinoKey: string;
  children: ReactNode;
}

export function GoftinoProvider({ goftinoKey, children }: GoftinoProviderProps) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!isGoftinoActive) return;
    const handleReady = () => setIsReady(true);
    window.addEventListener("goftino_ready", handleReady);
    return () => window.removeEventListener("goftino_ready", handleReady);
  }, []);

  const call = useCallback(
    <K extends keyof GoftinoAPI>(method: K, ...args: Parameters<GoftinoAPI[K]>) => {
      if (!isGoftinoActive || typeof window === "undefined" || !window.Goftino) return;
      // @ts-expect-error - spread args match method signature at call sites below
      window.Goftino[method](...args);
    },
    []
  );

  const value = useMemo<GoftinoContextValue>(
    () => ({
      isReady,
      isActive: isGoftinoActive,
      open: () => call("open"),
      close: () => call("close"),
      toggle: () => call("toggle"),
      destroy: () => call("destroy"),
      setUser: (user) => call("setUser", user),
      setWidget: (options) => call("setWidget", options),
      sendMessage: (text) => call("sendMessage", { text }),
      setUserId: (id, cb) => call("setUserId", id, cb),
      unsetUserId: () => call("unsetUserId"),
      getUserId: () => {
        if (!isGoftinoActive || typeof window === "undefined" || !window.Goftino)
          return null;
        return window.Goftino.getUserId();
      },
    }),
    [isReady, call]
  );

  return (
    <GoftinoContext.Provider value={value}>
      {isGoftinoActive && (
        <Script
          id="goftino-widget"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `!function(){var i="${goftinoKey}",a=window,d=document;function g(){var g=d.createElement("script"),s="https://www.goftino.com/widget/"+i,l=localStorage.getItem("goftino_"+i);g.async=!0,g.src=l?s+"?o="+l:s;d.getElementsByTagName("head")[0].appendChild(g);}"complete"===d.readyState?g():a.attachEvent?a.attachEvent("onload",g):a.addEventListener("load",g,!1);}();`,
          }}
        />
      )}
      {children}
    </GoftinoContext.Provider>
  );
}

// components/goftino/goftino-init.tsx
"use client";

import { useEffect } from "react";
import { useGoftino } from "./goftino-provider";

/**
 * Fires one-time setup once the widget is ready.
 * Rendered as a child of GoftinoProvider — stays entirely client-side,
 * so it never needs to cross the server/client prop boundary.
 */
export function GoftinoInit() {
  const { isReady, setWidget } = useGoftino();

  useEffect(() => {
    if (!isReady) return;
    setWidget({ hasIcon: false });
  }, [isReady, setWidget]);

  return null;
}

"use client";

import { useEffect } from "react";
import { GoftinoGetMessageType, GoftinoSendMessageType } from "./types";

interface UseGoftinoEventsOptions {
  onOpen?: () => void;
  onClose?: () => void;
  onSendMessage?: (type: GoftinoSendMessageType, content: unknown) => void;
  onGetMessage?: (type: GoftinoGetMessageType, content: unknown) => void;
}

export function useGoftinoEvents({
  onOpen,
  onClose,
  onSendMessage,
  onGetMessage,
}: UseGoftinoEventsOptions) {
  useEffect(() => {
    const open = () => onOpen?.();
    const close = () => onClose?.();
    const send = (e: WindowEventMap["goftino_sendMessage"]) =>
      onSendMessage?.(e.detail.type, e.detail.content);
    const get = (e: WindowEventMap["goftino_getMessage"]) =>
      onGetMessage?.(e.detail.type, e.detail.content);

    if (onOpen) window.addEventListener("goftino_openWidget", open);
    if (onClose) window.addEventListener("goftino_closeWidget", close);
    if (onSendMessage) window.addEventListener("goftino_sendMessage", send);
    if (onGetMessage) window.addEventListener("goftino_getMessage", get);

    return () => {
      window.removeEventListener("goftino_openWidget", open);
      window.removeEventListener("goftino_closeWidget", close);
      window.removeEventListener("goftino_sendMessage", send);
      window.removeEventListener("goftino_getMessage", get);
    };
  }, [onOpen, onClose, onSendMessage, onGetMessage]);
}

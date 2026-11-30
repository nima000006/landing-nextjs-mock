export interface GoftinoUser {
  email?: string;
  name?: string;
  about?: string;
  phone?: string;
  avatar?: string;
  tags?: string;
  metadata?: { key: string; value: string }[];
  forceUpdate?: boolean;
}

export interface GoftinoUserData {
  status: "success" | "error";
  name?: string;
  email?: string;
  phone?: string;
  about?: string;
  avatar?: string;
  firstVisit?: string;
  pageView?: string;
  location?: string;
  browser?: string;
  os?: string;
  hasChat?: boolean;
  tags?: string;
  message?: string;
}

export interface GoftinoWidgetOptions {
  iconUrl?: string;
  cssUrl?: string;
  soundUrl?: string;
  marginRight?: number;
  marginLeft?: number;
  marginBottom?: number;
  hasIcon?: boolean;
  hasSound?: boolean;
  counter?: string;
  filterWords?: string;
}

export interface GoftinoAPI {
  setUser: (user: GoftinoUser) => void;
  getUser: (cb: (data: GoftinoUserData) => void) => void;
  setWidget: (options: GoftinoWidgetOptions) => void;
  getUserId: () => string;
  setUserId: (id: string, cb?: (res: { status: "success" | "error" }) => void) => void;
  unsetUserId: () => void;
  sendMessage: (message: { text: string }) => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
  destroy: () => void;
}

export type GoftinoSendMessageType =
  | "text"
  | "file"
  | "voice"
  | "startForm"
  | "delayForm"
  | "offlineForm"
  | "answer"
  | "rating";

export type GoftinoGetMessageType = "text" | "file" | "voice" | "question";

declare global {
  interface Window {
    Goftino?: GoftinoAPI;
  }

  interface WindowEventMap {
    goftino_ready: CustomEvent<void>;
    goftino_openWidget: CustomEvent<void>;
    goftino_closeWidget: CustomEvent<void>;
    goftino_sendMessage: CustomEvent<{ type: GoftinoSendMessageType; content: unknown }>;
    goftino_getMessage: CustomEvent<{ type: GoftinoGetMessageType; content: unknown }>;
  }
}

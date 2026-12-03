/** Mock header navigation menu (same shape as menuItems). */
import type { HTMLAttributeAnchorTarget } from "react";

export type MenuChildItem = {
  title: string;
  href: string;
  target?: HTMLAttributeAnchorTarget | undefined;
};

export type MenuItem = {
  title: string;
  href: string;
  children?: MenuChildItem[];
};

export const MENU_ITEM_MOCK: MenuItem = {
  title: "home",
  href: "/",
};

export const MENU_ITEMS_MOCK: MenuItem[] = [
  {
    title: "home",
    href: "/",
  },
  {
    title: "our_services",
    href: "#",
    children: [
      { title: "self", href: "/our-services/food", target: "_self" },
      { title: "dorm", href: "/our-services/dorm", target: "_self" },
    ],
  },
  {
    title: "INFORMATION",
    href: "#",
    children: [
      {
        title: "EITA_CHANNEL",
        href: "https://eitaa.com/example",
        target: "_blank",
      },
      {
        title: "APPARAT_CHANNEL",
        href: "https://www.aparat.com/example",
        target: "_blank",
      },
    ],
  },
  {
    title: "faq",
    href: "/#faq",
  },
];

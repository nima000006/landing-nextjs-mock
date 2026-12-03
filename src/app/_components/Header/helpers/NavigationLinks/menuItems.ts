import { HTMLAttributeAnchorTarget } from "react";

export const menuItems: {
  title: string;
  href: string;
  children?: {
    title: string;
    href: string;
    target?: HTMLAttributeAnchorTarget | undefined;
  }[];
}[] = [
  {
    title: "home",
    href: "/",
  },
  // {
  //   title: "contact",
  //   href: "/contact",
  // },
  {
    title: "our_services",
    href: "#",
    children: [
      { title: "self", href: "/our-services/food", target: "_self" },
      { title: "dorm", href: "/our-services/dorm", target: "_self" },
      // { title: "insurance", href: "/our-services/insurances" },
      // { title: "digital_identity_card", href: "/our-services/id-card" },
      // { title: "my_doctor", href: "/our-services/my-doctor" },
    ],
  },
  {
    title: "INFORMATION",
    href: "#",
    children: [
      {
        title: "EITA_CHANNEL",
        href: "https://eitaa.com/Daneshjouyarofficial",
        target: "_blank",
      },
      {
        title: "APPARAT_CHANNEL",
        href: "https://www.aparat.com/Daneshjouyarofficial",
        target: "_blank",
      },
    ],
  },
  // {
  //   title: "about",
  //   href: "/about",
  // },
  {
    title: "faq",
    href: "/#faq",
  },
];

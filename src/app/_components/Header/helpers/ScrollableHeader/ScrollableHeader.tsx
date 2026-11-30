"use client";
import useScrollPosition from "@/app/hooks/useScrollPosition/useScrollPosition";
import { FC } from "react";

const ScrollableHeader: FC<{ children: React.ReactNode }> = ({ children }) => {
  const isScrolled = useScrollPosition();

  return (
    <header
      className={`dark:bg-bg-1 sticky top-0 right-0 z-99 h-[67px] w-full ${isScrolled ? "dark:bg-base-300 dark:bg-base-300/10 bg-white/65 shadow-md backdrop-blur-sm dark:backdrop-blur-sm" : "transparent"}`}
    >
      {children}
    </header>
  );
};

export default ScrollableHeader;

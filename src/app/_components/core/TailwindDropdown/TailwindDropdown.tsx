"use client";
import { FC, useRef, useState, ReactNode } from "react";
import { useOnClickOutside } from "usehooks-ts";

interface DropdownItem {
  label: ReactNode;
  key: string | number;
}

interface TailwindDropdownProps {
  items: DropdownItem[];
  children: ReactNode;
  className?: string;
}

const TailwindDropdown: FC<TailwindDropdownProps> = ({
  items,
  children,
  className = "",
}) => {
  const [isOptionsExpanded, setIsOptionsExpanded] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useOnClickOutside(ref as React.RefObject<HTMLElement>, () =>
    setIsOptionsExpanded(false)
  );

  return (
    <div className={`relative ${className}`} ref={ref}>
      <div
        className="cursor-pointer"
        onClick={() => setIsOptionsExpanded(!isOptionsExpanded)}
      >
        {children}
      </div>

      {isOptionsExpanded && (
        <div className="absolute top-full z-10 mt-2 flex w-max min-w-[200px] flex-col gap-1 rounded-lg bg-bg-1 p-2 shadow-md backdrop-blur-sm">
          {items.map((item) => (
            <div
              key={item.key}
              className="hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md px-3 py-2 transition-colors"
              onClick={() => setIsOptionsExpanded(false)}
            >
              {item.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TailwindDropdown;

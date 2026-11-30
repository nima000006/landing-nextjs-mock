"use client";
import React, { useRef, useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import CustomButton from "../../antdComponents/CustomButton/CustomButton";
import "./_expandableContainer.css";

interface ExpandableContainerProps {
  children: React.ReactNode;
  maxHeight?: number;
  openButtonText?: string;
  closeButtonText?: string;
  hasUnExpandButton?: boolean;
}

const ExpandableContainer: React.FC<ExpandableContainerProps> = ({
  children,
  maxHeight = 200,
  openButtonText,
  closeButtonText,
  hasUnExpandButton = false,
}) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [measuredHeight, setMeasuredHeight] = useState(0);

  const t = useTranslations();

  useEffect(() => {
    const el = contentRef.current;
    if (el) {
      const fullHeight = el.scrollHeight;
      setMeasuredHeight(fullHeight);
      setIsOverflowing(fullHeight > maxHeight);
    }
  }, [children, maxHeight]);

  return (
    <div>
      <div
        ref={contentRef}
        style={{
          maxHeight: expanded ? measuredHeight : maxHeight,
          overflow: "hidden",
          transition: "max-height 0.3s ease",
        }}
      >
        {children}
      </div>
      <div className="flex justify-center">
        {isOverflowing && !expanded && (
          <CustomButton
            type="text"
            className="text-center text-base font-black text-primary-6"
            onClick={() => setExpanded(true)}
          >
            {openButtonText ? openButtonText : t("see_more")}
          </CustomButton>
        )}
        {hasUnExpandButton && isOverflowing && expanded && (
          <CustomButton type="text" onClick={() => setExpanded(false)}>
            {closeButtonText ? closeButtonText : t("see_less")}
          </CustomButton>
        )}
      </div>
    </div>
  );
};

export default ExpandableContainer;

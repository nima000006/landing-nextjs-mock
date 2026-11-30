"use client";

import { ReactNode } from "react";
import CustomButton from "../../core/antdComponents/CustomButton/CustomButton";

interface AppDownloadButtonProps {
  onClick: () => void;
  icon: ReactNode;
  label: string;
  loadingLabel?: string;
  loading?: boolean;
  disabled?: boolean;
}

const AppDownloadButton = ({
  onClick,
  icon,
  label,
  loadingLabel,
  loading = false,
  disabled = false,
}: AppDownloadButtonProps) => {
  return (
    <CustomButton
      type="primary"
      onClick={onClick}
      loading={loading}
      disabled={disabled}
      icon={!loading ? icon : undefined}
      className="flex h-10! w-full max-w-[160px] items-center justify-center gap-1.5! text-xs! font-black! sm:h-11! sm:max-w-[180px] sm:text-sm! md:h-12! md:max-w-[190px] md:text-base! lg:h-[52px]! lg:max-w-[200px] lg:text-base!"
    >
      <span className="font-semibold">{loading ? (loadingLabel ?? label) : label}</span>
    </CustomButton>
  );
};

export default AppDownloadButton;

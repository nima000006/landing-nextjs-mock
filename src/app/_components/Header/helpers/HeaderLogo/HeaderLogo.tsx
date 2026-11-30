import { IconDaneshjouyarLogo } from "@/app/_components/core/icons/icons";

const HeaderLogo = ({ fillColor = "#0E0CFF" }: { fillColor?: string }) => {
  return (
    <div className="flex items-center gap-2">
      <IconDaneshjouyarLogo
        viewBox="0 0 139 33"
        width={139}
        height={33}
        fill={fillColor}
        stroke="#ffffff0"
      />
    </div>
  );
};

export default HeaderLogo;

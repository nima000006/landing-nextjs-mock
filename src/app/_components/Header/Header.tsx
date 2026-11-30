import { FC } from "react";
import ScrollableHeader from "./helpers/ScrollableHeader/ScrollableHeader";
import HeaderLogo from "./helpers/HeaderLogo/HeaderLogo";
import NavigationLinks from "./helpers/NavigationLinks/NavigationLinks";
import MobileHeader from "./helpers/MobileHeader/MobileHeader";
import DownloadAppButton from "./helpers/DownloadAppButton/DownloadAppButton";
import "./_header.css";
interface Props {
  locale: string;
}

export const Header: FC<Props> = ({ locale }) => {
  return (
    <ScrollableHeader>
      <nav className="container h-full max-w-full md:px-10">
        <div className="flex h-full items-center justify-between gap-2 px-4">
          {/* LOGO */}
          <div className="flex items-center sm:gap-4 lg:gap-8">
            <div className="flex items-center justify-center">
              <HeaderLogo />
            </div>

            {/* MAIN MENU ITEMS */}
            <NavigationLinks locale={locale} />
          </div>

          <div className="flex items-center gap-4">
            {/*  THEME SWITCH BUTTON */}
            {/* <div className="hidden md:flex">
              <ThemeSwitcher />
            </div> */}
            {/* ACTION BUTTONS */}
            {/* <div className="hidden gap-4 md:flex">
              <LanguageSwitcher locale={locale} />
            </div> */}
            {/*  ACTION BUTTONS */}
            <div className="hidden md:flex">
              <DownloadAppButton />
            </div>
          </div>

          {/* MOBILE HEADER */}
          <MobileHeader locale={locale} />
        </div>
      </nav>
    </ScrollableHeader>
  );
};

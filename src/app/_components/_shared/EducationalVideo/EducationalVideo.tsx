import Image from "next/image";
import { PiPlayCircleLight } from "react-icons/pi";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import CustomButton from "../../core/antdComponents/CustomButton/CustomButton";
import { EducationalVideoProps, ModuleColorCreatorType } from "./educationalVideo.types";
import "./_educationalVideo.css";

const moduleColorCreator: ModuleColorCreatorType = {
  food: { border: "border-green-600", iconColor: "--green-600" },
  dorm: { border: "border-golden-purple-7", iconColor: "--golden-purple-7" },
  idCard: { border: "border-primary-6", iconColor: "--primary-6" },
  insurance: {
    border: "border-polar-green-200",
    iconColor: "--polar-green-200",
  },
};

const EducationalVideo = ({
  desktopBgImg,
  mobileBgImg,
  upCurveImg,
  description,
  module,
  videoLink,
  openInNewTab = false,
}: EducationalVideoProps) => {
  const t = useTranslations();

  return (
    <div className="educational-video-section-container relative mb-24 w-full md:mb-40">
      <div>
        <Image
          src={desktopBgImg}
          width={1914}
          height={448}
          alt="background"
          className="hidden max-h-[425px] md:block 2xl:w-full"
        />
        <Image
          src={mobileBgImg}
          width={352}
          height={319}
          alt="background"
          className="block max-h-[319px] w-full md:hidden"
        />
      </div>
      <div className="absolute top-20 z-10 w-full md:-top-5 lg:top-0 2xl:top-20">
        <div className="relative mx-auto hidden max-w-[372px] md:block">
          <Image
            src={upCurveImg}
            width={372}
            height={49}
            alt="background"
            className="max-w-[372px]"
          />
          <span className="lalezar absolute top-3 text-2xl font-black text-neutral-50 ltr:start-24 rtl:start-32">
            {t("educational_video")}
          </span>
        </div>
        <div className="mx-4 flex flex-col gap-4 rounded-2xl bg-neutral-50 p-[14px] md:mx-auto md:max-w-[580px]">
          <p className="text-neutral-11 text-center text-sm font-normal md:text-xl md:font-medium">
            {t(description)}
          </p>
          <div className="flex justify-center md:hidden">
            <Link
              href={videoLink}
              {...(openInNewTab && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
            >
              <CustomButton
                icon={<PiPlayCircleLight size={20} />}
                type="primary"
                style={{
                  backgroundColor: `var(${moduleColorCreator[module].iconColor})`,
                }}
              >
                {t("educational_video")}
              </CustomButton>
            </Link>
          </div>
          <Link
            href={videoLink}
            {...(openInNewTab && {
              target: "_blank",
              rel: "noopener noreferrer",
            })}
          >
            <div className="hidden w-full md:flex md:justify-center">
              <div
                className={`flex h-16 w-16 cursor-pointer items-center justify-center rounded-full border border-dashed ${moduleColorCreator[module].border} p-4`}
              >
                <PiPlayCircleLight
                  size={30}
                  color={`var(${moduleColorCreator[module].iconColor})`}
                />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EducationalVideo;

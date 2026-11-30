import IdCardBenefits from "@/app/_components/pageComponents/IdCard/Benefits/IdCardBenefits";
import IdCardDownloadApp from "@/app/_components/pageComponents/IdCard/DownloadApp/IdCardDownloadApp";
import IdCardEducationalVideo from "@/app/_components/pageComponents/IdCard/EducationalVideo/IdCardEducationalVideo";
import IdCardFrequentlyQuestions from "@/app/_components/pageComponents/IdCard/FrequentlyQuestions/IdCardFrequentlyQuestions";
import IdCardHero from "@/app/_components/pageComponents/IdCard/Hero/IdCardHero";
import IdCardHowActive from "@/app/_components/pageComponents/IdCard/HowActive/IdCardHowActive";
import IdCardNeedToHelp from "@/app/_components/pageComponents/IdCard/NeedToHelp/IdCardNeedToHelp";
import { notFound } from "next/navigation";

const IdCard = () => {
  return notFound();

  return (
    <>
      <section className="flex flex-col items-center justify-center">
        <IdCardHero />
        <IdCardBenefits />
        <IdCardHowActive />
        <IdCardEducationalVideo />
        <IdCardFrequentlyQuestions />
        <IdCardNeedToHelp />
        <IdCardDownloadApp />
      </section>
    </>
  );
};

export default IdCard;

import DormHero from "@/app/_components/pageComponents/Dorm/Hero/DormHero";
import DormFrequentlyQuestions from "@/app/_components/pageComponents/Dorm/FrequentlyQuestions/DormFrequentlyQuestions";
import DormEducationalVideo from "@/app/_components/pageComponents/Dorm/EducationalVideo/DormEducationalVideo";
import DormBenefits from "@/app/_components/pageComponents/Dorm/Benefits/DormBenefits";
import DormHowReserve from "@/app/_components/pageComponents/Dorm/HowReserve/DormHowReserve";
import DormDownloadApp from "@/app/_components/pageComponents/Dorm/DownloadApp/DormDownloadApp";
import GeneralNeedHelp from "@/app/_components/_shared/GeneralNeedHelp/GeneralNeedHelp";

const Dorm = () => {
  return (
    <div>
      <section className="flex flex-col items-center justify-center gap-1">
        <DormHero />
        <DormBenefits />
        <DormHowReserve />
        <DormEducationalVideo />
        <DormFrequentlyQuestions />
        {/* <DormNeedToHelp /> */}
        <DormDownloadApp />
        <GeneralNeedHelp />
      </section>
    </div>
  );
};

export default Dorm;

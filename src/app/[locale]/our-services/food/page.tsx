import FoodDownloadAppSection from "@/app/_components/pageComponents/Food/DownloadApp/FoodDownloadAppSection";
import FoodEducationalVideo from "@/app/_components/pageComponents/Food/EducationalVideo/FoodEducationalVideo";
import FoodFrequentlyQuestions from "@/app/_components/pageComponents/Food/FrequentlyQuestions/FoodFrequentlyQuestions";
import FoodBenefits from "@/app/_components/pageComponents/Food/Benefits/FoodBenefits";
import FoodHero from "@/app/_components/pageComponents/Food/Hero/FoodHero";
import FoodHowReserve from "@/app/_components/pageComponents/Food/HowReserve/FoodHowReserve";
import GeneralNeedHelp from "@/app/_components/_shared/GeneralNeedHelp/GeneralNeedHelp";

const Food = () => {
  return (
    <section className="flex flex-col items-center justify-center">
      <FoodHero />
      <FoodBenefits />
      <FoodHowReserve />
      <FoodEducationalVideo />
      <FoodFrequentlyQuestions />
      {/* <FoodNeedToHelp /> */}
      <FoodDownloadAppSection />
      <GeneralNeedHelp />
    </section>
  );
};

export default Food;

import InsuranceBenefits from "@/app/_components/pageComponents/Insurance/Benefits/InsuranceBenefits";
import InsuranceDownloadApp from "@/app/_components/pageComponents/Insurance/DownloadApp/InsuranceDownloadApp";
import InsuranceEducationalVideo from "@/app/_components/pageComponents/Insurance/EducationalVideo/InsuranceEducationalVideo";
import InsuranceFrequentlyQuestions from "@/app/_components/pageComponents/Insurance/FrequentlyQuestions/InsuranceFrequentlyQuestions";
import InsuranceHero from "@/app/_components/pageComponents/Insurance/Hero/InsuranceHero";
import InsuranceHowActive from "@/app/_components/pageComponents/Insurance/HowActive/InsuranceHowActive";
import InsuranceNeedToHelp from "@/app/_components/pageComponents/Insurance/NeedToHelp/InsuranceNeedToHelp";
import { notFound } from "next/navigation";

const Insurance = () => {
  return notFound();

  return (
    <section className="flex flex-col items-center justify-center">
      <InsuranceHero />
      <InsuranceBenefits />
      <InsuranceHowActive />
      <InsuranceEducationalVideo />
      <InsuranceFrequentlyQuestions />
      <InsuranceNeedToHelp />
      <InsuranceDownloadApp />
    </section>
  );
  // };
};

export default Insurance;

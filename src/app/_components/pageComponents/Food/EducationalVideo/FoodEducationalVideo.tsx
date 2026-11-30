import EducationalVideo from "@/app/_components/_shared/EducationalVideo/EducationalVideo";

const FoodEducationalVideo = () => {
  return (
    <EducationalVideo
      desktopBgImg="/images/food/foodDesktopWave.png"
      mobileBgImg="/images/food/foodMobileWave.png"
      upCurveImg="/images/food/downloadVideoText.png"
      module="food"
      description="food_description_wave_section"
      videoLink="https://www.aparat.com/Daneshjouyarofficial"
      openInNewTab={true}
    />
  );
};

export default FoodEducationalVideo;

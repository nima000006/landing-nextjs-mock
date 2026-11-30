import Image from "next/image";
import React from "react";

const DoYouKnow = async () => {
  return (
    <div className="container mb-20 flex justify-center md:mb-44">
      <Image
        unoptimized
        src="/images/home/doYouKnow.webp"
        width={564}
        height={152}
        alt="do you know"
      />
    </div>
  );
};

export default DoYouKnow;

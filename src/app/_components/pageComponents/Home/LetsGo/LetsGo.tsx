import Image from "next/image";
import React from "react";

const LetsGo = async () => {
  return (
    <div className="container mb-7 flex w-full">
      <div className="flex justify-start sm:hidden">
        <Image
          unoptimized
          src="/images/home/vStepper.png"
          width={256}
          height={575}
          alt="stepper"
          className="justify-start"
        />
      </div>
      <div className="hidden sm:block">
        <Image
          unoptimized
          src="/images/home/hStepper.png"
          width={1282}
          height={381}
          alt="stepper"
        />
      </div>
    </div>
  );
};

export default LetsGo;

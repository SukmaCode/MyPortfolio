import React from "react";
import Navbar from "../components/layout/Navbar";
import BtnContact from "../components/ui/BtnContact";
import myPhoto from "../assets/images/myphoto-transparent.png";

export default function Home() {
  const myName = "Galang";
  const speciality = {
    highlight: "Front",
    rest: "end Developer",
  };

  const description =
    "A Frontend Developer with experience in React, Tailwind, and modern web technologies";

  return (
    <section className="relative bg-[#171717] min-h-screen w-full overflow-hidden">
      {/* GRADIENT BACKGROUND */}
      {/* <div
        className="absolute inset-0 pointer-events-none glow-move"
        style={{
          background:
            "radial-gradient(100% 110% at 50% 50%, rgba(226,20,233,0.35) 6%, rgba(23,23,23,0.85) 45%, #171717 100%)",
        }}
      /> */}

      {/* CONTENT */}
      <div className="relative z-10">
        <Navbar />

        <div
          className="
          flex flex-col-reverse
          lg:flex-row
          items-center
          justify-center
          gap-10
          px-8
          pt-30
          lg:min-h-[calc(100vh-80px)]
        "
        >
          {/* TEXT SECTION */}
          <div
            className="
            w-full
            flex flex-col
            items-center
            lg:items-start
            text-center
            lg:text-left
            gap-4
          "
          >
            <h1 className="text-white text-3xl sm:text-4xl xl:text-5xl font-dmbold">
              Hello,
            </h1>

            <h1 className="text-white text-3xl sm:text-4xl xl:text-5xl font-dmbold">
              I'm {myName}
            </h1>

            <p className="text-white text-lg sm:text-xl xl:text-2xl font-dmbold">
              <span className="text-[#E214E9]">{speciality.highlight}</span>
              {speciality.rest}
            </p>

            <div className="relative max-w-xl">
              <span className="hidden lg:block absolute left-0 top-1 h-10 w-1 bg-[#E214E9]" />
              <p className="text-gray-300 text-sm sm:text-base xl:text-lg lg:pl-4">
                {description}
              </p>
            </div>

            <BtnContact />
          </div>

          {/* IMAGE SECTION */}
          <div className="w-full lg:w-1/3 flex justify-center">
            {/* <img
              src={myPhoto}
              alt="My Photo"
              className="
                w-50
                sm:w-60
                md:w-72
                lg:w-80
                xl:w-96
                aspect-square
                object-cover
                rounded-full
              "
            /> */}
          </div>
        </div>
      </div>
    </section>
  );
}

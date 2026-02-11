import React, { useState } from "react";

import CardProjects from "../components/ui/CardProjects";

export default function Projects() {
  return (
    <section className="relative p-8 bg-[#171717] flex flex-col gap-6">
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background: `
      radial-gradient(100% 100% at 0% 10%, rgba(226,20,233,0.35) 10%, rgba(23,23,23,0.85) 40%, #171717 100%),
      radial-gradient(100% 100% at 0% 90%, rgba(226,20,233,0.35) 10%, rgba(23,23,23,0.85) 40%, #171717 100%)
    `,
        }}
      />

      <div className="flex flex-col justify-center items-center gap-4 relative z-20">
        <h1 className="font-dmmedium text-white text-2xl sm:text-4xl">
          Projects
        </h1>
        <p className="text-gray-400 text-xs sm:text-lg">
          The following is a list of skills that I have mastered
        </p>
        <CardProjects />
      </div>
    </section>
  );
}

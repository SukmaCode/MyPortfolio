import React from "react";

export default function BtnContact() {
  return (
    <div className="relative">
      <button
        className="relative z-10 w-30 h-10 md:w-40 md:h-14 cursor-pointer bg-[#E214E9] text-white text-sm md:text-lg font-dmbold
             transition-all
             hover:translate-x-2 hover:translate-y-2 hover:shadow-[0px_4px_20px] hover:shadow-[#E214E9]"
      >
        Contact me
      </button>
      <span className="absolute w-30 h-10 md:w-40 md:h-14 border border-[#E214E9] -bottom-2 left-2"></span>
    </div>
  );
}

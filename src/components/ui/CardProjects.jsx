import React, { useState } from "react";
import devsparimage from "../../assets/images/devspar-logo.webp";
import githubimage from "../../assets/images/github.svg";

export default function CardProjects() {
  const [isOpenImage, setIsOpenImage] = useState(null);
  const listProjects = [
    {
      names: "Devspar",
      image: devsparimage,
      description: "Lorem ipsum Lorem ipsum Lorem ipsum Lorem ipsum",
    },
    {
      names: "Devspar",
      image: githubimage,
      description: "Lorem ipsum Lorem ipsum Lorem ipsum Lorem ipsum",
    },
    {
      names: "Devspar",
      image: devsparimage,
      description: "Lorem ipsum Lorem ipsum Lorem ipsum Lorem ipsum",
    },
    {
      names: "Devspar",
      image: githubimage,
      description: "Lorem ipsum Lorem ipsum Lorem ipsum Lorem ipsum",
    },
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative">
      {listProjects.map((item, index) => {
        return (
          <div
            key={index}
            onClick={() => setIsOpenImage(item.image)}
            className="group bg-[#252525] h-70 flex flex-col gap-4 rounded-md cursor-pointer transition-all duration-300 hover:scale-105"
          >
            <img
              src={item.image}
              alt={item.description}
              className="h-20 bg-contain object-cover rounded-t-md"
            />
            <div className="px-2">
              <h1 className="font-semibold text-white font-dmbold">
                {item.names}
              </h1>
              <p className="text-sm text-gray-300 font-dmregular">
                {item.description}
              </p>
            </div>
          </div>
        );
      })}
      {isOpenImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
          onClick={() => setIsOpenImage(null)}
        >
          <div
            className="relative bg-[#1f1f1f] p-4 rounded-lg"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              className="absolute top-2 right-2 text-white text-xl"
              onClick={() => setIsOpenImage(null)}
            >
              ✕
            </button>

            <img
              src={isOpenImage}
              alt="Preview"
              className="max-w-[90vw] max-h-[80vh] object-contain mx-auto"
            />
          </div>
        </div>
      )}
    </div>
  );
}

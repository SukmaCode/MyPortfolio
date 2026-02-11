import React, { useState } from "react";
import htmlimage from "../assets/images/html.svg";
import cssimage from "../assets/images/css.svg";
import jsimage from "../assets/images/javascript.svg";
import tailwindimage from "../assets/images/tailwind.svg";
import reactimage from "../assets/images/react.svg";
import viteimage from "../assets/images/vite.svg";
import githubimage from "../assets/images/github.svg";
import gitimage from "../assets/images/git.svg";

export default function Skills() {
  const [openIndex, setOpenIndex] = useState(null);
  const mySkills = [
    {
      skill: "HTML",
      image: htmlimage,
      description: `Experienced in building 
      semantic, well-structured,  
      and accessible web pages 
      using modern HTML5 
      standards. Familiar with 
      SEO-friendly markup 
      and best practices for 
      web accessibility.`,
      bgType: "solid",
      bgBack: "#E44F26",
    },
    {
      skill: "CSS",
      image: cssimage,
      description: `Skilled in creating responsive and visually appealing user 
      interfaces using Flexbox, Grid, and modern CSS techniques. Able to implement 
      animations, transitions, and maintain clean, reusable styles.`,
      bgType: "solid",
      bgBack: "#1572B6",
    },
    {
      skill: "Javascript",
      image: jsimage,
      description: `Proficient in writing clean and efficient 
      JavaScript to handle dynamic content, DOM manipulation, and asynchronous 
      operations. Experienced with API integration and basic error handling.`,
      bgType: "solid",
      bgBack: "#F5DE19",
      textcolor: "#000000",
    },
    {
      skill: "Tailwind",
      image: tailwindimage,
      description: `Proficient in writing clean and efficient JavaScript 
      to handle dynamic content, DOM manipulation, and asynchronous operations. 
      Experienced with API integration and basic error handling.`,
      bgType: "solid",
      bgBack: "#38BDF8",
      textcolor: "#000000",
    },
    {
      skill: "React",
      image: reactimage,
      description: `Skilled in developing component-based user interfaces using React. 
      Familiar with React Hooks, state management, props, and building reusable 
      components for scalable frontend applications.`,
      bgType: "solid",
      bgBack: "#61DAFB",
      textcolor: "#000000",
    },
    {
      skill: "Vite",
      image: viteimage,
      description: `Experienced in setting up and developing modern frontend 
      projects using Vite for fast development, hot module replacement, and 
      optimized build performance.`,
      bgType: "gradient",
      bgBack: "linear-gradient(135deg, #41D1FF, #BD34FE)",
    },
    {
      skill: "Github",
      image: githubimage,
      description: `Used GitHub for version control, collaboration, 
      and project management. Familiar with repositories, pull requests, 
      issue tracking, and maintaining clean commit histories.`,
      bgType: "solid",
      bgBack: "#F9F9F9",
      textcolor: "#000000",
    },
    {
      skill: "Git",
      image: gitimage,
      description: `Proficient in using Git for source code management, 
      including branching, merging, resolving conflicts, and maintaining 
      organized version control workflows.`,
      bgType: "solid",
      bgBack: "#F34F29",
    },
  ];
  return (
    <section className="relative p-4 bg-[#171717] flex flex-col items-center gap-6">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(100% 100% at 0% 90%, rgba(226,20,233,0.35) 10%, rgba(23,23,23,0.85) 40%, #171717 100%)",
        }}
      />
      <div className="text-center relative z-10">
        <h1 className="font-dmmedium text-white text-2xl sm:text-4xl">
          What I do
        </h1>
        <p className="text-gray-400 text-xs sm:text-lg">
          The following is a list of skills that I have mastered
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {mySkills.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className={`group relative cursor-pointer bg-[#191919]
                         rounded-md text-center
                         w-40 h-50 lg:w-50 lg:h-60
                         flex flex-col justify-center items-center
                         transition-all duration-900
                         shadow-[1px_2px_10px_rgba(0,0,0,0.5)]
                         ${
                           isOpen
                             ? "-translate-z-8 rotate-y-180 rotate-0"
                             : "translate-z-0 rotate-y-0 rotate-0"
                         }`}
            >
              <img
                src={item.image}
                alt={item.skill}
                className={`mx-auto w-20 transition-all duration-300 group-hover:scale-125
                    ${isOpen ? "opacity-0 hidden" : "opacity-100 block"}`}
              />

              <p
                className={`text-white mt-2 font-dmregular transition-all duration-600
                ${isOpen ? "opacity-0 hidden" : "opacity-100 block"}`}
              >
                {item.skill}
              </p>

              {/* DESCRIPTION */}
              <div
                className={`absolute inset-0 flex flex-col justify-center items-center rounded-xl transition-opacity duration-500
                ${isOpen ? "opacity-100" : "opacity-0"}
                [backface-visibility:hidden]`}
                style={{
                  background:
                    item.bgType === "gradient" ? item.bgBack : item.bgBack,
                }}
              >
                <p
                  className="text-gray-300 text-xs font-dmbold leading-relaxed rotate-y-180"
                  style={{
                    color: item.textcolor || "#fff",
                  }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaBriefcase } from "react-icons/fa";
import osis from "../assets/osis.jpg";
import Glucian from "../assets/Glucian.png";
import c from "../assets/c.avif";


const ExperiencePage = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: false, offset: 80 });
    window.addEventListener("pageshow", () => AOS.refreshHard());
  }, []);

  const experiences = [
    {
      title: "WEB development intern",
      company: "Glucian Technology Pvt. Ltd.",
      period: "June -July 2025",
      description:
        "Built full-stack web applications using MongoDB, Express.js, React.js, and Node.js. Integrated APIs, database operations, and dynamic UI components for real-world projects. Enhanced problem-solving skills through debugging, performance optimization, and teamwork.",
      logo: Glucian,
    },
    {
      title: "MERN Stack Developer Intern",
      company: "Oasis Infobyte",
      period: "August 2025",
      description:
        "Learned and applied React.js to build interactive web components. Assisted in creating responsive UI and improving website functionality. Developed responsive web interfaces using React.js.",
      logo: osis,
    },
    {
      title: "Frontend Developer Intern",
      company: "Code Soft",
      period: "June 2025",
      description:
        "Developed responsive web pages and UI components using HTML, CSS, JavaScript, and Bootstrap. Assisted in building and maintaining web applications, ensuring cross-browser compatibility. Gained hands-on experience in frontend development.",
      logo: c,
    },
  ];

  return (
    <section
      id="experience"
      className="bg-gradient-to-b from-black via-neutral-900 to-black text-white py-20 px-4 sm:px-6 md:px-12 lg:px-24"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-center mb-12">
          💼 My Experience
        </h2>

        <div className="flex flex-col gap-10">
          {experiences.map((exp, index) => (
            <div
              key={index}
              data-aos="fade-up"
              className="bg-white/5 backdrop-blur border border-white/10 rounded-3xl shadow-xl hover:shadow-indigo-500/20 transition duration-300 px-6 py-8 sm:px-8 sm:py-10 md:p-10 flex flex-col sm:flex-row items-center sm:items-start gap-6"
            >
              {/* Logo */}
              <div className="flex-shrink-0">
                <img
                  src={exp.logo}
                  alt={`${exp.company} logo`}
                  className="w-20 h-20 object-contain rounded-xl border border-white/10 bg-white/10 p-2"
                />
              </div>

              {/* Info */}
              <div className="flex-1 w-full">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                  <div className="flex items-center gap-3 mb-2 sm:mb-0">
                    <FaBriefcase className="text-indigo-500 text-xl" />
                    <h3 className="text-xl sm:text-2xl font-semibold">
                      {exp.title}
                    </h3>
                  </div>
                  <span className="inline-block text-xs bg-indigo-600/80 px-3 py-1 rounded-full text-white whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>

                <p className="text-gray-300 text-sm mb-1">{exp.company}</p>

                <p className="text-gray-400 mt-4 leading-relaxed text-sm sm:text-base">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperiencePage;

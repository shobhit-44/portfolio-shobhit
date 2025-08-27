import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { FaCode, FaLaptopCode, FaJava, FaPython  } from "react-icons/fa";
import Aboutimg from "../assets/About.jpg";

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true, offset: 100 });
    window.addEventListener("pageshow", () => AOS.refreshHard());
    return () => window.removeEventListener("pageshow", () => AOS.refreshHard());
  }, []);

  const skills = [
    { icon: <FaCode size={34} className="text-indigo-400" />, label: "MERN Stack" },
    { icon: <FaLaptopCode size={34} className="text-purple-400" />, label: "Web Dev" },
    { icon: <FaJava size={34} className="text-orange-400" />, label: "Java" },
    { icon: <FaPython size={34} className="text-blue-400" />, label: "Python" },
  ];

  return (
    <section
      id="about"
      className="relative bg-black text-white py-16 md:py-20 overflow-hidden"
    >
      {/* === Background Effects === */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-400 opacity-20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-[30rem] h-[30rem] bg-gradient-to-tr from-pink-500 via-indigo-500 to-blue-400 opacity-25 rounded-full blur-[160px] animate-[spin_40s_linear_infinite]"></div>
        <svg className="absolute w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="aboutGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#aboutGrid)" />
        </svg>
      </div>

      {/* === Content === */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-20">
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold text-center mb-12 tracking-wide"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 bg-clip-text text-transparent">
            About Me
          </span>
        </motion.h2>

        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
          {/* === Text Block === */}
          <motion.div
            className="md:w-1/2 text-center md:text-left"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2 }}
          >
            <p className="text-lg md:text-xl text-gray-300 mb-4 leading-relaxed">
              Hi 👋, I’m <span className="text-white font-semibold">Shobhit Kumar</span>, a{" "}
              <span className="text-cyan-400 font-bold">B.Tech CSE 3rd Year Student</span>.
              Passionate about building modern web apps, solving problems, and
              exploring Ai tools.
            </p>
            <p className="text-lg md:text-xl text-gray-400 mb-6 leading-relaxed">
              Skilled in <span className="font-medium text-purple-300">MERN Stack</span>,{" "}
              <span className="font-medium text-orange-300">Java</span>, and{" "}
              <span className="font-medium text-blue-300">Python</span>. Currently diving into{" "}
              <span className="text-green-300 font-semibold">AI & ML</span> while working on
              full-stack projects 🚀. My goal is to become a skilled {" "}
              <span className="text-pink-400 font-bold">MERN Stack and AI Developer</span> after graduation!
            </p>

            {/* === Skills Animated Grid === */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mt-6 justify-items-center">
              {skills.map((skill, idx) => (
                <motion.div
                  key={idx}
                  className="flex flex-col items-center text-center hover:scale-110 transition-transform"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.2, duration: 0.8 }}
                >
                  {skill.icon}
                  <p className="text-sm text-gray-300 mt-1">{skill.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* === 3D Image Block === */}
          <motion.div
            className="md:w-1/2 flex justify-center"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2 }}
          >
            <Tilt tiltMaxAngleX={15} tiltMaxAngleY={15} scale={1.1} transitionSpeed={1000}>
              <div className="relative w-72 h-72 md:w-80 md:h-80 group">
                <div className="absolute inset-0 rounded-2xl border-4 border-cyan-400 opacity-40 animate-grow-ring z-0"></div>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-purple-500 via-blue-400 to-cyan-300 blur-2xl opacity-40 group-hover:opacity-70 transition-opacity duration-500 z-0"></div>
                <div className="absolute inset-0 rounded-2xl backdrop-blur-lg bg-white/10 border border-white/20 shadow-xl z-10"></div>
                <img
                  src={Aboutimg}
                  alt="About"
                  className="relative z-20 w-full h-full object-cover rounded-2xl border-4 border-white/10 shadow-2xl group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </Tilt>
          </motion.div>
        </div>
      </div>

      {/* === Custom Animation === */}
      <style>{`
        @keyframes grow-ring {
          0% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.15); opacity: 0.2; }
          100% { transform: scale(1); opacity: 0.4; }
        }
        .animate-grow-ring {
          animation: grow-ring 3s ease-in-out infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default About;

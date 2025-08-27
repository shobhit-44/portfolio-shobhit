import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import HomeImage from "../assets/HomeImage.jpg";

// Only MERN + AI skill symbols
const skills = [
  "⚛️", // React
  "🌿", // MongoDB
  "🟢", // Node.js
  "🖥️", // Express
  "🤖", // AI
  "🧠", // Machine Learning
  "📊", // Data
  "⚡", // Fast API / Performance
];

const Home = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true, offset: 100 });
    window.addEventListener("pageshow", () => AOS.refreshHard());
    return () =>
      window.removeEventListener("pageshow", () => AOS.refreshHard());
  }, []);

  return (
    <div
      id="home"
      className="relative bg-black text-white overflow-hidden px-4 py-24 sm:py-32 min-h-screen flex items-center justify-center"
    >
      {/* === Foreground Content === */}
      <div className="relative z-10 flex flex-col items-center text-center gap-6 max-w-3xl mx-auto">
        {/* === Profile Image === */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <Tilt
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            scale={1.1}
            transitionSpeed={1500}
          >
            <div className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 animate-float">
              <div className="absolute inset-0 rounded-full border-4 border-cyan-400 opacity-40 animate-grow-ring"></div>
              <div className="absolute inset-0 rounded-full bg-blue-500 blur-2xl opacity-30 animate-pulse"></div>
              <div className="absolute inset-0 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm shadow-inner shadow-black"></div>
              <img
                src={HomeImage}
                alt="Shobhit Kumar"
                className="relative w-full h-full rounded-full object-cover border-4 border-black shadow-xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </Tilt>
        </motion.div>

        {/* === Heading === */}
        <motion.h1
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent animate-text-glow transition-all duration-500 hover:scale-105 hover:text-white hover:drop-shadow-glow cursor-pointer"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          I'm Shobhit Kumar, MERN-Stack Developer
        </motion.h1>

        {/* === Subheading === */}
        <motion.p
          className="mt-2 text-sm sm:text-base md:text-lg text-blue-400 max-w-xl mx-auto px-2"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          Passionate about building modern, scalable, and responsive web
          applications 🚀
        </motion.p>

        {/* === CTA === */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          <a
            href="https://drive.google.com/file/d/1PYNJmcdyYrWXr58A-IWtf1U1Zp7_vmHq/view?usp=drivesdk"
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-block px-8 py-3 text-sm sm:text-base font-semibold tracking-wide rounded-full overflow-hidden group"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 transition-all duration-500 group-hover:blur-lg group-hover:scale-110"></span>
            <span className="relative text-white">✨ Download Resume</span>
          </a>
        </motion.div>
      </div>

      {/* === Falling Skills Background === */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {skills.map((skill, i) => (
          <span
            key={i}
            className="absolute text-2xl sm:text-3xl md:text-4xl animate-fall"
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${8 + Math.random() * 7}s`, // slower fall
              animationDelay: `${Math.random() * 5}s`,
            }}
          >
            {skill}
          </span>
        ))}
      </div>

      {/* === Gradient/Glow BG === */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-400 opacity-30 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tr from-blue-500 via-purple-600 to-pink-500 opacity-20 rounded-full blur-[140px] animate-[spin_40s_linear_infinite]"></div>
      </div>

      {/* === Custom Animations === */}
      <style>{`
        @keyframes text-glow {
          0%, 100% {
            text-shadow: 0 0 10px rgba(59,130,246,0.8), 0 0 20px rgba(59,130,246,0.6);
          }
          50% {
            text-shadow: 0 0 20px rgba(34,211,238,0.8), 0 0 40px rgba(168,85,247,0.6);
          }
        }
        .animate-text-glow {
          animation: text-glow 3s ease-in-out infinite;
        }
        .hover\\:drop-shadow-glow:hover {
          text-shadow: 0 0 10px rgba(34,211,238,0.8), 0 0 25px rgba(147,51,234,0.7), 0 0 30px rgba(59,130,246,0.8);
        }
        @keyframes grow-ring {
          0% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.15); opacity: 0.2; }
          100% { transform: scale(1); opacity: 0.4; }
        }
        .animate-grow-ring {
          animation: grow-ring 3s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        @keyframes fall {
          0% { transform: translateY(-100%); opacity: 0; }
          20% { opacity: 1; }
          100% { transform: translateY(120vh); opacity: 0; }
        }
        .animate-fall {
          animation: fall linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Home;

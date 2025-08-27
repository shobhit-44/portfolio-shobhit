import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";

import modify from "../assets/modify.png";
import sargam from "../assets/sargam.png";
import blog from "../assets/blog.jpg";
import { FaHtml5, FaCss3Alt, FaJs, FaReact } from "react-icons/fa";
import { SiTailwindcss, SiMongodb, SiExpress, SiNodedotjs } from "react-icons/si";

const frontendProjects = [
  {
    id: 1,
    name: "Sargam Orchestra Trolley ",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: sargam,
    github: "https://github.com/shobhit-44/Sargam-Orchestra-Trolley",
    preview: "https://shobhit-44.github.io/Sargam-Orchestra-Trolley/",
    description:
      "🎶 Sargam Orchestra Trolley Website Real-world client project created for Sargam Orchestra to showcase their musical trolley services.Built using HTML, CSS, and JavaScript with fully responsive website ",
  },
  {
    id: 2,
    name: "Moodify 🎭✨",
    technologies: ["HTML", "CSS", "Tailwind", "React", "GtHub"],
    image: modify,
    github: "https://github.com/shobhit-44/moodify",
    preview: "https://moodify0.netlify.app/",
    description:
      "✨ Developed in React.js, Tailwind CSS, and Framer Motion with smooth animations 🚀 Built in 4 days, delivering a modern and engaging user experience.📱 Designed with responsive UI and interactive 3D effects.",
  },
  {
    id: 3,
    name: "Bihari-blogs",
    technologies: ["HTML", "CSS", "JavaScript" ,"GtHub"],
    image: blog,
    github: "https://github.com/shobhit-44/Bihari-blog",
    preview: "https://shobhit-44.github.io/Bihari-blog/",
    description:
      "A blogging platform created to share Bihar’s culture, food, and lifestyle. Developed with HTML, CSS, and JavaScript ensuring responsive design.ocused on clean reading experience and easy navigation for users.",
  },
];

const mernProjects = [
  { id: 1, name: "🚧 Coming Soon", description: "Learning Mode – MERN Project", technologies: ["MongoDB", "Express", "React", "Node.js"] },
  { id: 2, name: "🚧 Coming Soon", description: "Learning Mode – MERN Project", technologies: ["MongoDB", "Express", "React", "Node.js"] },
  { id: 3, name: "🚧 Coming Soon", description: "Learning Mode – MERN Project", technologies: ["MongoDB", "Express", "React", "Node.js"] },
];

const techIcons = {
  HTML: <FaHtml5 className="text-orange-500" title="HTML5" />,
  CSS: <FaCss3Alt className="text-blue-500" title="CSS3" />,
  JavaScript: <FaJs className="text-yellow-400" title="JavaScript" />,
  Tailwind: <SiTailwindcss className="text-cyan-400" title="Tailwind CSS" />,
  React: <FaReact className="text-blue-300" title="React" />,
  MongoDB: <SiMongodb className="text-green-500" title="MongoDB" />,
  Express: <SiExpress className="text-gray-400" title="Express" />,
  "Node.js": <SiNodedotjs className="text-green-400" title="Node.js" />,
};

const Projects = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: false, offset: 80 });
    window.addEventListener("pageshow", () => AOS.refreshHard());
  }, []);

  const renderCards = (projects) =>
    projects.map((project, index) => (
      <motion.div
        key={project.id}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.2 }}
        viewport={{ once: true }}
      >
        <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} glareEnable={true} glareColor="white" className="w-full h-full">
          <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-transform duration-500 flex flex-col hover:scale-[1.05]">
            {project.image && (
              <motion.img
                src={project.image}
                alt={project.name}
                className="w-full h-48 sm:h-56 md:h-64 object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.4 }}
              />
            )}
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-2xl font-bold mb-2">{project.name}</h3>
              <p className="text-gray-300 text-sm mb-3">{project.description}</p>
              <div className="flex gap-3 mb-4 text-2xl flex-wrap">
                {project.technologies.map((tech, i) => (
                  <span key={i}>{techIcons[tech]}</span>
                ))}
              </div>
              {project.github && (
                <div className="mt-auto flex flex-wrap gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-medium hover:scale-105 transition-all duration-300 shadow-md"
                  >
                    🔗 GitHub
                  </a>
                  <a
                    href={project.preview}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full bg-gradient-to-r from-green-600 to-blue-600 text-white text-sm font-medium hover:scale-105 transition-all duration-300 shadow-md"
                  >
                    🚀 Live Preview
                  </a>
                </div>
              )}
            </div>
          </div>
        </Tilt>
      </motion.div>
    ));

  return (
    <section className="bg-gradient-to-b from-black via-gray-900 to-black text-white py-20" id="project">
      <div className="container mx-auto px-6 sm:px-8 md:px-16 lg:px-24">
        <h2 className="text-4xl font-bold text-center mb-12">💼 My Projects</h2>

        {/* Frontend Projects */}
        <h3 className="text-3xl font-semibold mb-8 text-center text-blue-400">
          🎨 Frontend Projects
        </h3>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {renderCards(frontendProjects)}
        </div>

        {/* MERN Projects */}
        <h3 className="text-3xl font-semibold mt-16 mb-8 text-center text-green-400">
          ⚡ MERN Projects
        </h3>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {renderCards(mernProjects)}
        </div>
      </div>
    </section>
  );
};

export default Projects;

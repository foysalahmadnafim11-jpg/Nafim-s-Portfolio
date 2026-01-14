import React from "react";
import { motion } from "framer-motion";

const projects = [
  { title: "Portfolio Website", link: "#" },
  { title: "AI Chatbot", link: "#" },
  { title: "Digital Marketing Campaign", link: "#" },
  { title: "Photography Gallery", link: "#" },
];

const Project = () => {
  return (
    <section id="projects" className="min-h-screen flex flex-col justify-center items-center bg-purple-600 text-white px-4">
      <motion.h2
        className="text-3xl md:text-4xl font-bold mb-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Projects
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
        {projects.map((project, index) => (
          <motion.a
            key={project.title}
            href={project.link}
            className="bg-purple-800 p-6 rounded-lg shadow-lg text-center hover:bg-purple-500 transition"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 * index }}
          >
            {project.title}
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Project;

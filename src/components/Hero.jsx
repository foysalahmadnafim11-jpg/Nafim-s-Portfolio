import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="hero" className="w-full h-screen bg-purple-800 text-white flex flex-col justify-center items-center text-center px-4">
      <motion.h1
        className="text-4xl md:text-6xl font-bold mb-4"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Hi, I'm Md Foysal Ahmad Nafim
      </motion.h1>

      <motion.p
        className="text-lg md:text-2xl mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        Tech Enthusiast | Digital Marketer | Creative Designer | Photographer
      </motion.p>

      <motion.a
        href="#contact"
        className="px-6 py-3 bg-purple-600 rounded-full hover:bg-purple-500 transition"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
      >
        Contact Me
      </motion.a>
    </section>
  );
};

export default Hero;

import React from "react";
import { motion } from "framer-motion";

const services = ["Web Development", "Digital Marketing", "Creative Design", "Photography"];

const WhatIDo = () => {
  return (
    <section id="whatido" className="min-h-screen flex flex-col justify-center items-center bg-purple-700 text-white px-4">
      <motion.h2
        className="text-3xl md:text-4xl font-bold mb-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        What I Do
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        {services.map((service, index) => (
          <motion.div
            key={service}
            className="bg-purple-800 p-6 rounded-lg shadow-lg text-center hover:bg-purple-600 transition cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 * index }}
          >
            {service}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default WhatIDo;

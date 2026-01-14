import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.footer
      className="w-full bg-purple-900 text-white py-6 mt-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="max-w-7xl mx-auto text-center">
        <p>© {new Date().getFullYear()} Md Foysal Ahmad Nafim. All rights reserved.</p>
        <div className="flex justify-center space-x-4 mt-2">
          <motion.a href="#" className="hover:text-purple-400 transition" whileHover={{ scale: 1.1 }}>
            LinkedIn
          </motion.a>
          <motion.a href="#" className="hover:text-purple-400 transition" whileHover={{ scale: 1.1 }}>
            GitHub
          </motion.a>
          <motion.a href="#" className="hover:text-purple-400 transition" whileHover={{ scale: 1.1 }}>
            Instagram
          </motion.a>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function WhatIDo() {
  const [open, setOpen] = useState(false);

  return (
    <section className="what">
      <h2>What I Do</h2>

      <button onClick={() => setOpen(!open)}>
        {open ? "Show Less" : "Read More"}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            exit={{ scaleY: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="glass"
          >
            <p><span className="highlight">Tech Enthusiast</span> & Learner</p>
            <p>Helping <span className="highlight">small businesses</span> grow</p>
            <p><span className="highlight">CEFR C1 English</span> communicator</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

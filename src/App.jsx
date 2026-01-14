import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhatIDo from "./components/WhatIDo";
import Project from "./components/Projects";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App font-sans bg-purple-900 text-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen flex justify-center items-center bg-purple-700 text-white px-4"
      >
        <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
      </section>

      {/* What I Do Section */}
      <WhatIDo />

      {/* Projects Section */}
      <Project />

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex justify-center items-center bg-purple-500 text-white px-4"
      >
        <h2 className="text-3xl md:text-4xl font-bold">Contact Me</h2>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;

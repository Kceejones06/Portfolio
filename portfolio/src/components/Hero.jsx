import { motion } from "motion/react";
import fineboy from "../assets/fineboy.png";
import cvFile from "../assets/kelechicv.pdf";


export function Hero() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center px-6 text-center md:text-left md:flex-row md:items-center md:gap-12 max-w-7xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex-1"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
          Hi, I’m Ikediuwa Kelechi
        </h1>

        <p className="text-gray-300 text-lg mb-6">
          I design and build high-performance web applications using React,
          Node.js, and modern development technologies. I love transforming ideas
          into fully functional products—from clean UI components to efficient
          backend logic. Every project I build is focused on speed,
          responsiveness, and a seamless user experience.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <a
            href="#projects"
            className="inline-block px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-indigo-500/50 transition-shadow"
          >
            View Projects
          </a>
         <a
          href={cvFile}
          download="Ikediuwa_Kelechi_CV.pdf"
          className="px-6 py-3 border border-white text-white rounded-lg hover:bg-white hover:text-black transition">
  Download CV
           </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex-1 mt-10 md:mt-0 flex justify-center"
      >
        <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 overflow-hidden shadow-lg">
          <img
            src={fineboy}
            alt="Kelechi"
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>
    </section>
  );
}

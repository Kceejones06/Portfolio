import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import cvFile from "../assets/kelechicv.pdf";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems = ["Home", "Projects", "Skills", "Contact"];

  const scrollToSection = (section) => {
    const id = section.toLowerCase();
    const el = document.getElementById(id);
    if (!el) return;

    const yOffset = -90; // height of fixed navbar
    const y =
      el.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({ top: y, behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-2 left-0 right-0 z-50"
    >
      <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3 bg-white/20 dark:bg-black/20 backdrop-blur-md rounded-full border border-white/20 dark:border-white/10 shadow-lg">

        {/* Logo */}
        <motion.div whileHover={{ scale: 1.05 }} className="cursor-pointer">
         
          <h2 className=" text-purple-300 text-2xl">     
            KCEE <span className="text-purple-400"> DEV  </span> 
               </h2>
        </motion.div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-zinc-200 font-medium">
          {navItems.map((item) => (
            <motion.li key={item} whileHover={{ scale: 1.05 }}>
              <button
                onClick={() => scrollToSection(item)}
                className="hover:text-indigo-400 transition-colors"
              >
                {item}
              </button>
            </motion.li>
          ))}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-4">
          {/* CV Button */}
          <a
            href={cvFile}
            download="Ikediuwa_Kelechi_CV.pdf"
            className="px-6 py-3 border border-white text-white rounded-lg hover:bg-white hover:text-black transition"
          >
            Download CV
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden w-12 h-12 flex items-center justify-center rounded-full border border-zinc-700 bg-zinc-900"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.ul
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.3 }}
          className="md:hidden flex flex-col gap-4  bg-gray-950 border-zinc-800"
        >
          {navItems.map((item) => (
            <li key={item}>
              <button
                onClick={() => scrollToSection(item)}
                className="w-full text-left text-zinc-200 hover:text-indigo-400 transition-colors"
              >
                {item}
              </button>
            </li>
          ))}
        </motion.ul>
      )}
    </motion.header>
  );
}

import { motion } from "motion/react";
import { Github, ExternalLink } from "lucide-react";
import MenuImg from "../assets/Menu.png";
import GardenImg from "../assets/garden.png";
import onyemaImg from "../assets/onyema.png";



// ✅ Project data
const projects = [
  {
    title: "JONES HUB",
    description:
      "A full-featured e-commerce platform with payment integration and admin dashboard.",
    tags: ["React", "Node.js", "MongoDB","Tailwind CSS"],
    image: MenuImg,
    github: "https://github.com/Kceejones06/Jones-hub-restaurant-",
    demo: "https://jones-hub-restaurant.vercel.app/",
  },
  {
    title: "Garden View",
    description:
      "Garden View is a simple, modern project with a clean design and responsive layout focused on clarity and visual appeal.",
    tags: ["React", "Node.js", "MongoDB","Tailwind CSS"],
    image: GardenImg,
    github: "https://github.com/Kceejones06/Garden-view",
    demo: "https://garden-view-ojzr.vercel.app",
  },
   {
    title: "Onyema Audit",
    description:
      "Onyema Audit is a professional audit and accounting firm dedicated to delivering accurate, transparent, and reliable financial services. The firm supports businesses with auditing, tax, and advisory solutions that promote compliance, growth, and long-term financial stability.",
    tags: ["React", "Node.js", "MongoDB","Tailwind CSS"],
    image: onyemaImg,
    github: "https://github.com/Kceejones06/onyema-audit",
    demo: "https://onyema-audit.vercel.app",
  },
  
];

// ✅ Component
export function Projects() {
  return (
    <section id="projects" className="min-h-screen px-6 py-20 max-w-7xl mx-auto">
      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="mb-4 text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Featured Projects
        </h2>
        <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
          Some of my recent works showcasing my skills and experience.
        </p>
      </motion.div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="rounded-2xl overflow-hidden bg-white/20 dark:bg-black/20 border border-white/30 dark:border-white/10 shadow-md hover:shadow-lg transition-all"
          >
            {/* Project Image */}
            <div className="h-48 w-full overflow-hidden bg-white/20 dark:bg-black/20 backdrop-blur-md">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Project Content */}
            <div className="p-6">
              <h3 className="font-semibold mb-2 dark:text-white">{project.title}</h3>
              <p className="text-white dark:text-white mb-4">{project.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full text-sm bg-white/20 dark:bg-black/20 border border-white/30 dark:border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <a
                  href={project.github}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/30 dark:bg-black/30 border border-white/30 dark:border-white/10 hover:bg-white/40 dark:hover:bg-black/40 transition-colors"
                >
                  <Github className="w-4 h-4" /> Code
                </a>
                <a
                  href={project.demo}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg hover:shadow-indigo-500/50 transition-shadow"
                >
                  <ExternalLink className="w-4 h-4" /> Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// import { Moon, Sun } from "lucide-react";
// import { motion } from "motion/react";

// export function ThemeToggle({ theme, toggleTheme }) {
//   return (
//     <motion.button
//       whileHover={{ scale: 1.1 }}
//       whileTap={{ scale: 0.9 }}
//       onClick={toggleTheme}
//       className="relative w-12 h-12 rounded-full flex items-center justify-center border border-white/20 dark:border-white/10 bg-white/10 dark:bg-black/20 backdrop-blur-md hover:bg-white/20 dark:hover:bg-black/30 transition-colors"
//       aria-label="Toggle theme"
//     >
//       <motion.div
//         initial={false}
//         animate={{
//           rotate: theme === "dark" ? 0 : -180,
//           scale: theme === "dark" ? 1 : 0,
//         }}
//         transition={{ duration: 0.3 }}
//         className="absolute"
//       >
//         <Moon className="w-5 h-5 text-yellow-400" />
//       </motion.div>
//       <motion.div
//         initial={false}
//         animate={{
//           rotate: theme === "light" ? 0 : 180,
//           scale: theme === "light" ? 1 : 0,
//         }}
//         transition={{ duration: 0.3 }}
//         className="absolute"
//       >
//         <Sun className="w-5 h-5 text-orange-400" />
//       </motion.div>
//     </motion.button>
//   );
// }

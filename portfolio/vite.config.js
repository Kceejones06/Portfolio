// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,jsx,ts,tsx}",
//   ],
//   darkMode: 'class', // class-based dark mode
//   theme: {
//     extend: {
//       colors: {
//         bg: 'var(--bg)',
//         text: 'var(--text)',
//       },
//     },
//   },
//   plugins: [],
// };


import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": new URL("./src", import.meta.url).pathname,
    },
  },
});

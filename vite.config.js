import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" makes the built site work on GitHub Pages (in a sub-folder) and on Vercel.
export default defineConfig({
  plugins: [react()],
  base: "./",
});

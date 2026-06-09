import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" makes the build work on any static host (Vercel, Netlify,
// GitHub Pages project subpaths) without extra config.
export default defineConfig({
  plugins: [react()],
  base: "./",
});

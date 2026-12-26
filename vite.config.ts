import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so the build works on GitHub Pages project paths
// (username.github.io/repo/) as well as at a domain root.
export default defineConfig({
  plugins: [react()],
  base: "./",
});

import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  root: resolve(process.cwd(), "Portfolio"),
  base: "/Portfolio/",
  plugins: [react(), tailwindcss()],
  build: {
    outDir: resolve(process.cwd(), "dist/Portfolio"),
    emptyOutDir: true,
    sourcemap: false,
  },
});

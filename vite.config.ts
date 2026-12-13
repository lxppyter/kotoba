import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages: https://lxppyter.github.io/kotoba/
export default defineConfig(({ command, isPreview }) => ({
  base: command === "build" || isPreview ? "/kotoba/" : "/",
  plugins: [react()],
  server: { port: 5173 },
  build: { chunkSizeWarningLimit: 1500 }, // kelime listesi pakete gömülü
}));

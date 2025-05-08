import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./vitest.setup.ts",
    coverage: {
      exclude: [
        "src/styles",
        "vite.config.ts",
        "eslint.config.js",
        "**/*.d.ts",
        "src/interfaces/**",
        "src/components/common/ParticlesBackground/**",
        "src/components/common/FramerMotion/**",
      ],
    },
  },
});

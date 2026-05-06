/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    environmentOptions: {
      jsdom: {
        url: "http://localhost/",
      },
    },
    setupFiles: ["./src/test/setup.ts"],
    css: false,
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    exclude: ["node_modules", "dist", "src/challenges/**"],
  },
  build: {
    rollupOptions: {
      // Only exclude from final bundle, not from processing
      output: {
        manualChunks: (id) => {
          // Don't include starter files in chunks
          if (
            id.includes("challenges/") &&
            (id.includes("exercise-") || id.includes("challenge-")) &&
            !id.includes("-end.")
          ) {
            return undefined; // Exclude from bundle
          }
        },
      },
    },
  },
});

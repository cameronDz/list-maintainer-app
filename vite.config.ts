import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
// Test config lives in vitest.config.ts.
export default defineConfig({
  plugins: [react()],
  base: "/list-maintainer-app/",
  server: {
    port: 3000,
    open: true,
  },
  build: {
    target: "es2020",
    outDir: "build",
  },
});

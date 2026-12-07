import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Keep the REACT_APP_ prefix so the existing .env.local keeps working.
  envPrefix: "REACT_APP_",
  server: { port: 3000 },
  // Output to build/ so the Dockerfile's COPY path stays the same.
  build: { outDir: "build" },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.js"
  }
});

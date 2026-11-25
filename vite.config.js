import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import seoPlugin from "./scripts/seo-plugin.mjs";

// US Star Auto Sale — React SPA
export default defineConfig({
  plugins: [react(), seoPlugin()],
  server: {
    port: 5173,
    open: true,
  },
  build: {
    outDir: "dist",
  },
});

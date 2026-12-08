import { defineConfig } from "vite";

export const siteBasePath = "/AMCO/";

export default defineConfig({
  base: siteBasePath,
  server: {
    proxy: {
      "/api": {
        target: "http://127.0.0.1:8787",
        changeOrigin: false,
      },
    },
  },
  build: {
    manifest: true,
    rollupOptions: {
      input: "index.html",
    },
  },
});
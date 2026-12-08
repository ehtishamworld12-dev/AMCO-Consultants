import { defineConfig } from "vite";

export const siteBasePath = "/AMCO-Consultants/";

export default defineConfig({
  base: siteBasePath,
  build: {
    manifest: true,
  },
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },
});
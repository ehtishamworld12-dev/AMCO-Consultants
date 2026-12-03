import { defineConfig } from "vite";

export default defineConfig({
  base: "/AMCO-Consultants/",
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

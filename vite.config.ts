import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
const resolve = (p: string) => new URL(p, import.meta.url).pathname;
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@app": resolve("./src/app"),
      "@core": resolve("./src/core"),
      "@features": resolve("./src/features"),
      "@shared": resolve("./src/shared"),
      "@styles": resolve("./src/assets/styles"),
      "@types": resolve("./src/shared/types"),
    },
  },
});

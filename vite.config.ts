import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/Bot-o-de-inser-o/",
  plugins: [react(), tailwindcss()],
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" membuat hasil build bisa di-host di mana saja
// (GitHub Pages subfolder, Netlify, Vercel, dsb).
export default defineConfig({
  plugins: [react()],
  base: "./",
});

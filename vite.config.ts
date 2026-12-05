import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
    build: {
      outDir: "./docs",
    },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@app": path.resolve(import.meta.dirname, "./src/app"),
      "@features": path.resolve(import.meta.dirname, "./src/features"),
      "@components": path.resolve(import.meta.dirname, "./src/components"),
      "@shared": path.resolve(import.meta.dirname, "./shared"),
      "@actions": path.resolve(import.meta.dirname, "./actions"),
      "@lib": path.resolve(import.meta.dirname, "./src/lib"),
      "@hooks": path.resolve(import.meta.dirname, "./src/hooks"),
    },
  },
})

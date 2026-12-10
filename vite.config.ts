import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Porta 1420 é a que o Tauri espera no modo desktop (npm run tauri dev).
export default defineConfig({
  plugins: [react()],
  clearScreen: false,
  server: { port: 1420, strictPort: true },
});

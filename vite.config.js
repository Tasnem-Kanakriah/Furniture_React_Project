import tailwindcss from '@tailwindcss/vite';
import react from "@vitejs/plugin-react";
import {
  defineConfig
} from "vite";

// https://vite.dev/config/
export default defineConfig({
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@material-tailwind/react/**/*.{js,ts,jsx,tsx}"
  ],
  plugins: [
    react(),
    tailwindcss(),
  ],
});
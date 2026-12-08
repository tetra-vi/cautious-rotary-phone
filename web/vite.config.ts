import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The 3D hero (three.js + react-three-fiber) is lazy-loaded via React.lazy,
// so Vite splits it into its own chunk that never blocks first paint.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  build: { chunkSizeWarningLimit: 1100 },
});

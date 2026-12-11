// frontend/vite.config.ts - Vite bundler configuration bridging the ShadCN UI and TradingView Charts.
import path from "path"; // Node path helper for alias resolution
import { defineConfig } from "vite"; // Vite configuration factory
import react from "@vitejs/plugin-react"; // Official React Fast Refresh & JSX plugin

export default defineConfig({
  plugins: [react()], // Enable React JSX transformation
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"), // Map '@/' to frontend/src for clean ShadCN imports
      "@charts": path.resolve(__dirname, "../market_data/charts"), // Map '@charts/' to TradingView chart modules
      react: path.resolve(__dirname, "./node_modules/react"), // Share single React instance with chart components
      "react-dom": path.resolve(__dirname, "./node_modules/react-dom"), // Share ReactDOM instance
      "lightweight-charts": path.resolve(__dirname, "./node_modules/lightweight-charts"), // Resolve TradingView Lightweight Charts
      "lucide-react": path.resolve(__dirname, "./node_modules/lucide-react"), // Resolve Lucide icons
    },
  },
  server: {
    fs: {
      allow: [path.resolve(__dirname, "..")], // Allow Vite dev server to import files from ../market_data/charts
    },
    proxy: {
      "/api": "http://127.0.0.1:8000", // Forward API calls to FastAPI backend during dev mode
    },
  },
  build: {
    outDir: "dist", // Emit static production bundle into frontend/dist for FastAPI offline serving
    emptyOutDir: true, // Clean previous build artifacts before bundling
  },
});

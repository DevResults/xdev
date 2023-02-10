import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import type { VitePWAOptions } from "vite-plugin-pwa"
import { VitePWA as vitePWA } from "vite-plugin-pwa"
import wasm from "vite-plugin-wasm"
import topLevelAwait from "vite-plugin-top-level-await"

const pwaOptions: Partial<VitePWAOptions> = {
  // LATER: Add an env switch for this?
  mode: "production",
  includeAssets: ["favicon.ico"],
  srcDir: "src",
  filename: "sw.ts",
  registerType: "autoUpdate",
  strategies: "injectManifest",
  injectManifest: {
    globPatterns: ["**/*.{js,css,html,ico,wasm}"],
  },
  manifest: {
    name: "XDev",
    short_name: "XDev",
    description: "DevResults local-first team app",
    theme_color: "#ffffff",
    background_color: "#FFFFFF",
    display: "standalone",
    icons: [
      {
        src: "local-128x128.png", // <== don't add slash, for testing
        sizes: "128x128",
        type: "image/png",
      },
      {
        src: "local-192x192.png", // <== don't add slash, for testing
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/local-512x512.png", // <== don't remove slash, for testing
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "local-512x512.png", // <== don't add slash, for testing
        sizes: "512x512",
        type: "image/png",
        purpose: "any maskable",
      },
    ],
  },
  devOptions: {
    // LATER: Add an env switch for this?
    // process.env.SW_DEV === "true",
    enabled: false,
    type: "module",
    navigateFallback: "index.html",
  },
}

export default defineConfig({
  plugins: [wasm(), topLevelAwait(), react(), vitePWA(pwaOptions)],

  worker: {
    format: "es",
    plugins: [wasm(), topLevelAwait()],
  },

  optimizeDeps: {
    // This is necessary because otherwise `vite dev` includes two separate
    // versions of the JS wrapper. This causes problems because the JS
    // wrapper has a module level variable to track JS side heap
    // allocations, and initializing this twice causes horrible breakage
    exclude: [
      "@automerge/automerge-wasm",
      "@automerge/automerge-wasm/bundler/bindgen_bg.wasm",
      "@syntect/wasm",
    ],
  },

  server: {
    fs: {
      strict: false,
    },
  },
})

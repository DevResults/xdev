import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import type { VitePWAOptions } from "vite-plugin-pwa"
import { VitePWA as vitePWA } from "vite-plugin-pwa"
import wasm from "vite-plugin-wasm"
import topLevelAwait from "vite-plugin-top-level-await"
import icons from "unplugin-icons/vite"

import iconsResolver from "unplugin-icons/resolver"
import autoImport from "unplugin-auto-import/vite"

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
        src: "icon-128x128.png",
        sizes: "128x128",
        type: "image/png",
        purpose: "any maskable",
      },
      {
        src: "icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any maskable",
      },
      {
        src: "icon-256x256.png",
        sizes: "256x256",
        type: "image/png",
        purpose: "any maskable",
      },
      {
        src: "icon-512x512.png",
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
  plugins: [
    wasm(),
    topLevelAwait(),
    react(),
    vitePWA(pwaOptions),
    autoImport({
      dts: false,
      resolvers: [
        iconsResolver({
          prefix: false,
          extension: "jsx",
          enabledCollections: ["tabler"],
          alias: {
            icon: "tabler",
          },
        }),
      ],
    }),
    icons({ compiler: "jsx", jsx: "react" }),
  ],

  worker: {
    format: "es",
    plugins: () => [wasm(), topLevelAwait()],
  },

  optimizeDeps: {
    // This is necessary because otherwise `vite dev` includes two separate
    // versions of the JS wrapper. This causes problems because the JS
    // wrapper has a module level variable to track JS side heap
    // allocations, and initializing this twice causes horrible breakage
    exclude: ["@automerge/automerge-wasm/bundler/bindgen_bg.wasm", "@syntect/wasm"],
  },

  server: {
    fs: {
      strict: false,
    },
  },
})

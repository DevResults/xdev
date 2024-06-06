import { defineWorkspace } from "vitest/config"

export default defineWorkspace([
  {
    // add "extends" to merge two configs together
    extends: "./vite.config.js",
    test: {
      include: ["app/**/*.test.ts"],
      name: "app",
    },
  },
  {
    test: {
      include: ["**/*.benchmark.ts"],
      name: "benchmark",
    },
  },
])

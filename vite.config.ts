/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { viteStaticCopy } from "vite-plugin-static-copy";

const webOnly = Boolean(process.env.BASE_PATH);

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    ...(webOnly
      ? []
      : [
          viteStaticCopy({
            targets: [
              {
                src: "node_modules/pyodide/**/*",
                dest: "pyodide",
              },
            ],
          }),
        ]),
  ],
  base: process.env.BASE_PATH ?? "./",
  worker: {
    format: "es",
  },
  test: {
    include: ["src/**/*.test.{ts,tsx}"],
    setupFiles: ["./src/test-setup.ts"],
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      external: ["electron"],
      output: {
        format: "es",
      },
    },
  },
  optimizeDeps: {
    exclude: ["pyodide"],
    include: ["monaco-editor", "sucrase"],
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5174,
    strictPort: true,
    fs: {
      strict: false,
      allow: [".."],
    },
  },
  define: {
    "process.env.NODE_ENV": JSON.stringify(process.env.NODE_ENV),
  },
});

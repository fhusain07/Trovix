import path from "path";
import { writeFileSync } from "node:fs";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "local-bundle-inventory",
      generateBundle(_options, bundle) {
        if (!process.env.TROVIX_BUNDLE_REPORT) return;
        const modules = Object.values(bundle).flatMap((output) =>
          output.type === "chunk" ? Object.keys(output.modules) : [],
        );
        if (modules.some((id) => id.endsWith("entry-server.tsx"))) return;
        const packages = Array.from(
          new Set(
            modules.flatMap((id) => {
              const match = id.match(
                /node_modules[\\/]((?:@[^\\/]+[\\/])?[^\\/]+)/,
              );
              return match ? [match[1].replace(/\\/g, "/")] : [];
            }),
          ),
        ).sort();
        writeFileSync(
          process.env.TROVIX_BUNDLE_REPORT,
          JSON.stringify({ packages, moduleCount: modules.length }, null, 2),
        );
      },
    },
  ],
  base: "/",
  build: {
    minify: "esbuild",
    sourcemap: false,
    cssCodeSplit: true,
    target: "esnext",
    ssr: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (
            id.includes("react") ||
            id.includes("react-dom") ||
            id.includes("react-router") ||
            id.includes("scheduler")
          ) {
            return "vendor-react";
          }
          if (id.includes("framer-motion")) return "vendor-framer";
          if (id.includes("@radix-ui")) return "vendor-radix";
          if (id.includes("formik") || id.includes("yup")) return "vendor-form";
          if (id.includes("lucide")) return "vendor-icons";
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});

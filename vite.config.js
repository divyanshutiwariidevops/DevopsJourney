import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

function publishClientRoutes() {
  const routes = ["gcp"];
  return {
    name: "publish-client-routes",
    apply: "build",
    closeBundle() {
      const dist = resolve("dist");
      const index = resolve(dist, "index.html");
      for (const route of routes) {
        copyFileSync(index, resolve(dist, `${route}.html`));
        const dir = resolve(dist, route);
        mkdirSync(dir, { recursive: true });
        copyFileSync(index, resolve(dir, "index.html"));
      }
    }
  };
}

export default defineConfig({
  plugins: [react(), publishClientRoutes()]
});

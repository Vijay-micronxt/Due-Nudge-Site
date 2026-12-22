import { defineConfig } from "vitest/config";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { publicRoutes } from "./src/content/pageMetadata";

function prerenderedPreviewRoutes(): Plugin {
  return {
    name: "prerendered-preview-routes",
    configurePreviewServer(server) {
      server.middlewares.use((request, _response, next) => {
        const incomingRequest = request as typeof request & { url?: string };
        if (!incomingRequest.url) {
          next();
          return;
        }

        const [requestPath] = incomingRequest.url.split("?");
        const route = requestPath.replace(/\/+$/, "") || "/";
        if (route !== "/" && publicRoutes.includes(route)) {
          incomingRequest.url = `${route}/index.html${incomingRequest.url.slice(requestPath.length)}`;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), prerenderedPreviewRoutes()],
  test: {
    environment: "jsdom",
  },
});

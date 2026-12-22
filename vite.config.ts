import { defineConfig } from "vitest/config";
import { loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { publicRoutes } from "./src/content/pageMetadata";

function replaceBrandName(value: string, productName: string) {
  return value
    .replaceAll("DUE NUDGE", productName.toUpperCase())
    .replaceAll("Due Nudge", productName)
    .replaceAll("due nudge", productName);
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("'", "&#39;");
}

function productNamePlugin(productName: string): Plugin {
  if (/[\r\n<>"'`\\]/.test(productName)) {
    throw new Error(
      "VITE_PRODUCT_NAME cannot contain quotes, markup characters or line breaks.",
    );
  }

  return {
    name: "product-name",
    enforce: "pre",
    transform(code, id) {
      if (id.includes("/node_modules/")) return null;
      const transformed = replaceBrandName(code, productName);
      return transformed === code ? null : transformed;
    },
    transformIndexHtml(html) {
      return replaceBrandName(html, escapeHtml(productName));
    },
  };
}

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

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "VITE_");
  const productName = env.VITE_PRODUCT_NAME?.trim() || "Due Nudge";

  return {
    plugins: [
      react(),
      tailwindcss(),
      productNamePlugin(productName),
      prerenderedPreviewRoutes(),
    ],
    test: {
      environment: "jsdom",
    },
  };
});

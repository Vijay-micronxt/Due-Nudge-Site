import { createElement } from "react";
import { renderToPipeableStream } from "react-dom/server";
import { PassThrough } from "node:stream";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(root, "dist");
const vite = await createServer({
  configFile: path.join(root, "vite.config.ts"),
  server: { middlewareMode: true },
  appType: "custom",
  resolve: {
    alias: [
      {
        find: "react-router-dom",
        replacement: fileURLToPath(import.meta.resolve("react-router-dom")),
      },
      {
        find: /^react-router$/,
        replacement: fileURLToPath(import.meta.resolve("react-router")),
      },
      {
        find: "react-router/dom",
        replacement: fileURLToPath(import.meta.resolve("react-router/dom")),
      },
    ],
  },
});

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function replaceMeta(html, attribute, name, content) {
  const tag = new RegExp(`<meta\\s+${attribute}="${name}"[^>]*\\/>`);
  return html.replace(
    tag,
    `<meta ${attribute}="${name}" content="${escapeHtml(content)}" />`,
  );
}

function addBreadcrumbSchema(html, page, siteUrl) {
  if (page.path === "/") return html;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: page.title,
        item: `${siteUrl}${page.path}`,
      },
    ],
  };
  return html.replace(
    "</head>",
    `<script id="route-breadcrumb-schema" type="application/ld+json">${JSON.stringify(schema)}</script>\n  </head>`,
  );
}

function renderRoute(App, StaticRouter, route) {
  return new Promise((resolve, reject) => {
    let markup = "";
    let renderError;
    const stream = new PassThrough();
    stream.setEncoding("utf8");
    stream.on("data", (chunk) => {
      markup += chunk;
    });
    stream.on("end", () => {
      if (renderError) reject(renderError);
      else resolve(markup);
    });
    stream.on("error", reject);

    const { pipe } = renderToPipeableStream(
      createElement(
        StaticRouter,
        { location: route },
        createElement(App),
      ),
      {
        onAllReady() {
          if (renderError) {
            reject(renderError);
            return;
          }
          pipe(stream);
        },
        onError(error) {
          renderError ??= error;
        },
        onShellError: reject,
      },
    );
  });
}

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.tsx");
  const { StaticRouter } = await vite.ssrLoadModule(
    fileURLToPath(import.meta.resolve("react-router-dom")),
  );
  const {
    getPageMetadata,
    productName,
    publicRoutes,
    siteUrl,
  } = await vite.ssrLoadModule("/src/content/pageMetadata.ts");
  const template = await readFile(
    path.join(outputDirectory, "index.html"),
    "utf8",
  );

  for (const route of publicRoutes) {
    const page = getPageMetadata(route);
    if (!page) throw new Error(`Missing page metadata for ${route}`);

    const markup = await renderRoute(App, StaticRouter, route);
    const title = `${page.title} | ${productName}`;
    const canonical = `${siteUrl}${page.path}`;
    let html = template
      .replaceAll("https://micronxt.com", siteUrl)
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
      .replace(
        `<link rel="canonical" href="${siteUrl}/" />`,
        `<link rel="canonical" href="${canonical}" />`,
      );

    html = replaceMeta(html, "name", "description", page.description);
    html = replaceMeta(html, "property", "og:title", title);
    html = replaceMeta(html, "property", "og:description", page.description);
    html = replaceMeta(html, "property", "og:url", canonical);
    html = replaceMeta(html, "property", "og:site_name", productName);
    html = replaceMeta(html, "name", "twitter:title", title);
    html = replaceMeta(html, "name", "twitter:description", page.description);
    html = addBreadcrumbSchema(html, page, siteUrl).replace(
      '<div id="root"></div>',
      `<div id="root">${markup}</div>`,
    );

    const relativeOutput =
      route === "/" ? "index.html" : path.join(route.slice(1), "index.html");
    const destination = path.join(outputDirectory, relativeOutput);
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, html);
    console.log(`Prerendered ${route}`);
  }

  for (const publicFile of ["robots.txt", "sitemap.xml"]) {
    const filePath = path.join(outputDirectory, publicFile);
    const content = await readFile(filePath, "utf8");
    await writeFile(
      filePath,
      content.replaceAll("https://micronxt.com", siteUrl),
    );
  }
} finally {
  await vite.close();
}

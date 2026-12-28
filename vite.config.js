import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const siteUrl =
    loadEnv(mode, process.cwd()).VITE_SITE_URL?.trim() ||
    (mode === "production" ? "https://vidhiajbani.com/" : "");
  const tags = [];
  let image = "portfolio-preview.jpg";
  if (siteUrl) {
    const site = new URL(siteUrl);
    if (
      site.protocol !== "https:" ||
      site.search ||
      site.hash ||
      site.username ||
      site.password
    ) {
      throw new Error(
        "VITE_SITE_URL must be a public HTTPS URL without credentials, query or fragment.",
      );
    }
    if (!site.pathname.endsWith("/")) site.pathname += "/";
    image = new URL(image, site).href;
    tags.push(
      { tag: "link", attrs: { rel: "canonical", href: site.href } },
      { tag: "meta", attrs: { property: "og:url", content: site.href } },
    );
  }
  tags.push(
    { tag: "meta", attrs: { property: "og:image", content: image } },
    { tag: "meta", attrs: { name: "twitter:image", content: image } },
  );
  return {
    base: "./",
    plugins: [
      react(),
      { name: "portfolio-sharing", transformIndexHtml: () => tags },
    ],
  };
});

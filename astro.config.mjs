// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://{{DOMAIN}}",
  output: "static",
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "el",
        locales: { el: "el-GR", en: "en" },
      },
    }),
  ],
  i18n: {
    defaultLocale: "el",
    locales: ["el", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  image: {
    responsiveStyles: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});

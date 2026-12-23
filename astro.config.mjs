import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { readFileSync } from "node:fs";
export default defineConfig({
  site: "https://daechanlife81.github.io",
  base: "/shortform-studio",
  trailingSlash: "always",
  build: {inlineStylesheets:'always'},
  integrations: [starlight({
    components: {ThemeProvider: "./src/Theme.astro"},
    title: "ShortForm Studio", favicon: "/mark.svg",
    logo: {src: "./public/mark.svg"},
    defaultLocale: "root", locales: {root: {label: "한국어", lang: "ko"}},
    sidebar: JSON.parse(readFileSync("nav.json", "utf8")),
    customCss: ["./src/styles/studio.css"],
    tableOfContents: {minHeadingLevel: 2, maxHeadingLevel: 3},
  })],
});

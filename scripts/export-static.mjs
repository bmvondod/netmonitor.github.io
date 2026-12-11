import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = new URL("../", import.meta.url).pathname;
const client = join(root, "dist/client");
const source = process.env.NETMONITOR_EXPORT_URL ?? "http://localhost:4173/";
const response = await fetch(source);

if (!response.ok) throw new Error(`Static export failed: ${response.status}`);

let html = await response.text();
html = html
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
  .replace(/<link\b[^>]*rel="(?:modulepreload|preload)"[^>]*>/gi, "")
  .replaceAll('href="/', 'href="./')
  .replaceAll('src="/', 'src="./')
  .replaceAll("http://localhost:3000/netmonitor-social.png", "./netmonitor-social.png")
  .replaceAll("http://localhost:4173/netmonitor-social.png", "./netmonitor-social.png");

await writeFile(join(client, "index.html"), html);

const manifest = JSON.parse(await readFile(join(client, ".vite/manifest.json"), "utf8"));
for (const entry of Object.values(manifest)) {
  for (const cssPath of entry.css ?? []) {
    const fullPath = join(client, cssPath);
    const css = await readFile(fullPath, "utf8");
    await writeFile(fullPath, css.replaceAll("url(/_next/static/_vinext_fonts/", "url(../_vinext_fonts/"));
  }
}

console.log(`Static GitHub Pages artifact written to ${client}`);

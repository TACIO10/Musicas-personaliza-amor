import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

const projectRoot = process.cwd();
const outputDir = path.join(projectRoot, "_site");
const repositoryPath = "/Musicas-personaliza-amor";

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });
await cp(path.join(projectRoot, "dist", "client"), outputDir, { recursive: true });

const workerUrl = pathToFileURL(path.join(projectRoot, "dist", "server", "index.js"));
workerUrl.searchParams.set("pages-build", Date.now().toString());
const { default: worker } = await import(workerUrl.href);
const response = await worker.fetch(
  new Request("https://tacio10.github.io/", {
    headers: { accept: "text/html" },
  }),
  { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
  { waitUntil() {}, passThroughOnException() {} },
);

if (!response.ok) throw new Error(`Static render failed: ${response.status}`);

let html = await response.text();
html = html
  .replace(/(src|href)="\/(?!\/)/g, `$1="${repositoryPath}/`)
  .replaceAll('\\"/', `\\"${repositoryPath}/`)
  .replaceAll("http://localhost:3000/og.png", `https://tacio10.github.io${repositoryPath}/og.png`)
  .replaceAll("https://tacio10.github.io/og.png", `https://tacio10.github.io${repositoryPath}/og.png`);

await writeFile(path.join(outputDir, "index.html"), html, "utf8");
await writeFile(path.join(outputDir, ".nojekyll"), "", "utf8");

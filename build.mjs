
import { build } from "esbuild";
import {
  readFileSync,
  writeFileSync,
  readdirSync,
  rmSync,
  copyFileSync,
  cpSync,
  mkdirSync,
  existsSync
} from "node:fs";
import { createHash } from "node:crypto";

// Remove previously generated JavaScript bundles
if (existsSync("assets")) {
  for (const f of readdirSync("assets")) {
    if (/^(app|index|chunk)-[\w-]+\.js$/.test(f)) {
      rmSync(`assets/${f}`);
    }
  }
}

const result = await build({
  entryPoints: ["src/main.js"],
  bundle: true,
  splitting: true,
  minify: true,
  legalComments: "none",
  format: "esm",
  target: "es2020",
  outdir: "assets",
  entryNames: "app-[hash]",
  chunkNames: "chunk-[hash]",
  metafile: true,
  logLevel: "info",

  // Enable JSX syntax inside .js files
  loader: {
    ".js": "jsx"
  }
});

// Find generated entry JavaScript file
const outs = Object.entries(result.metafile.outputs).filter(
  ([file]) => file.endsWith(".js")
);

const entry = outs.find(([, output]) => output.entryPoint)?.[0];

if (!entry) {
  throw new Error("Could not find the main JavaScript entry file.");
}

const name = entry.split("/").pop();

// Read index.html
let html = readFileSync("index.html", "utf8");

// Replace old JavaScript bundle reference
html = html.replace(
  /\/assets\/(?:app|index)-[\w-]+\.js/,
  `/assets/${name}`
);

// Remove old modulepreload links
html = html.replace(
  /\s*<link rel="modulepreload"[^>]*>/g,
  ""
);

// Preload static JavaScript chunks
const preloads = result.metafile.outputs[entry].imports
  .filter((item) => item.kind === "import-statement")
  .map(
    (item) =>
      `    <link rel="modulepreload" crossorigin href="/${item.path.replace(/\\/g, "/")}" />`
  )
  .join("\n");

// Add preload links before the main script
html = html.replace(
  /(\s*<script type="module"[^>]*><\/script>)/,
  `\n${preloads}$1`
);

// Generate content-based CSS filename
const stylesheet = html.match(
  /(<link\b[^>]*\bhref=")(\/assets\/index-[\w-]+\.css)(")/
);

if (!stylesheet) {
  throw new Error("Could not find the stylesheet link in index.html");
}

const css = readFileSync(stylesheet[2].slice(1));

const cssHash = createHash("sha256")
  .update(css)
  .digest("hex")
  .slice(0, 12);

const cssName = `index-${cssHash}.css`;

// Copy CSS with its new filename
writeFileSync(`assets/${cssName}`, css);

// Update stylesheet reference in HTML
html = html.replace(
  stylesheet[0],
  `${stylesheet[1]}/assets/${cssName}${stylesheet[3]}`
);

// Save updated index.html
writeFileSync("index.html", html);

// Build a complete deployable dist folder every time.
if (existsSync("dist")) {
  rmSync("dist", { recursive: true, force: true });
}
mkdirSync("dist", { recursive: true });

for (const [file] of Object.entries(result.metafile.outputs)) {
  if (file.endsWith(".js")) {
    const assetName = file.split("/").pop();
    mkdirSync("dist/assets", { recursive: true });
    copyFileSync(file, `dist/assets/${assetName}`);
  }
}

copyFileSync(`assets/${cssName}`, `dist/assets/${cssName}`);
copyFileSync("index.html", "dist/index.html");

for (const folder of ["images", "videos", "certificates"]) {
  if (existsSync(folder)) {
    cpSync(folder, `dist/${folder}`, { recursive: true });
  }
}

for (const file of ["_headers", "_redirects", "vercel.json", "htaccess", "nginx.conf.example"]) {
  if (existsSync(file)) {
    copyFileSync(file, `dist/${file}`);
  }
}

for (const route of ["contact", "services"]) {
  mkdirSync(`dist/${route}`, { recursive: true });
  copyFileSync("index.html", `dist/${route}/index.html`);
}

console.log(
  `index.html now loads /assets/${name} and /assets/${cssName}`
);

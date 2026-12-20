import esbuild from "esbuild";
import { statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outFile = path.join(rootDir, "passable-navbar.js");

await esbuild.build({
  entryPoints: [path.join(rootDir, "src", "index.ts")],
  outfile: outFile,
  bundle: true,
  format: "iife",
  target: "es2020",
  minify: true,
  legalComments: "none",
  banner: {
    js: "/** Passable Navbar v1.1.2 | Material 3 Expressive Hybrid Global & Card Navbar */",
  },
});

const sizeBytes = statSync(outFile).size;
console.log(
  `Built passable-navbar.js (${(sizeBytes / 1024).toFixed(1)} KB / ${sizeBytes.toLocaleString()} bytes)`
);

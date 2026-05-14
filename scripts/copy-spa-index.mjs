import { copyFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const clientDir = join(root, "dist", "client");
const shell = join(clientDir, "_shell.html");
const index = join(clientDir, "index.html");

if (!existsSync(shell)) {
  console.error("[copy-spa-index] Missing dist/client/_shell.html — run `npm run build` first.");
  process.exit(1);
}

copyFileSync(shell, index);
console.log("[copy-spa-index] Wrote dist/client/index.html from _shell.html");

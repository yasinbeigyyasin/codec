import { cp, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(projectRoot, "node_modules", "pyodide");
const destination = path.join(projectRoot, "public", "pyodide");

await mkdir(destination, { recursive: true });
await cp(source, destination, {
  recursive: true,
  force: true,
  filter: (entry) => !entry.endsWith(".map") && !entry.endsWith(".d.ts"),
});

console.log("Pyodide runtime copied to public/pyodide");
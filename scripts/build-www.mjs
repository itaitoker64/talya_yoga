/**
 * Assembles the static site into www/, which Capacitor packages into the APK.
 *
 * A whitelist, not a copy of the repo root: that would ship .git, node_modules,
 * the screenshots folder and the Vercel serverless function into the APK.
 */
import { cp, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const www = path.join(root, "www");

// api/ is deliberately absent — it is a Vercel serverless function. The native
// build calls the deployed copy over the network instead; see native-config.js.
const INCLUDE = ["index.html", "native-config.js", "assets", "uploads"];

await rm(www, { recursive: true, force: true });
await mkdir(www, { recursive: true });
for (const entry of INCLUDE) {
  await cp(path.join(root, entry), path.join(www, entry), { recursive: true });
}
console.log(`www/ assembled — ${INCLUDE.length} entries`);

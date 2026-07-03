#!/usr/bin/env node
import { execSync } from "node:child_process";
import { existsSync } from "node:fs";

// Build the TanStack Start app for Cloudflare.
console.log("Building app...");
execSync("vite build", { stdio: "inherit" });

if (!existsSync("dist/server/index.mjs")) {
  throw new Error("Server entry not found. Build may have failed.");
}

// Bundle the Nitro worker into a single Cloudflare Pages Function.
console.log("Bundling Cloudflare Pages worker...");
execSync(
  `esbuild dist/server/index.mjs --bundle --format=esm --platform=node --target=es2022 --outfile=dist/client/_worker.js --external:node:* --define:import.meta.url="'file:///worker.js'"`,
  { stdio: "inherit" },
);

console.log("Cloudflare Pages build ready in dist/client/");

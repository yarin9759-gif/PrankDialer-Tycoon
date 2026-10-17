// Copies the game into www/, the folder that goes inside the iPhone app.
// Only what the app needs: tools, store texts and old drafts stay out.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const out = path.join(root, "www");
const FILES = ["index.html", "privacy.html", "manifest.webmanifest", "sw.js"];
const DIRS = ["icons"];

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const f of FILES) fs.copyFileSync(path.join(root, f), path.join(out, f));
for (const d of DIRS) fs.cpSync(path.join(root, d), path.join(out, d), { recursive: true });
console.log(`www/ is ready (${FILES.length} files + ${DIRS.join(", ")})`);

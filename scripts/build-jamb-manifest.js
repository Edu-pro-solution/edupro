// scripts/build-jamb-manifest.js
const fs = require("fs");
const path = require("path");

const SOURCE =
  process.env.JAMB_SOURCE ||
  "/Users/user/Downloads/classmarkapi/subject";
const DEST = path.join(__dirname, "..", "public", "jamb");

// Start fresh so deleted questions don't linger
fs.rmSync(DEST, { recursive: true, force: true });
fs.mkdirSync(DEST, { recursive: true });
fs.cpSync(SOURCE, DEST, { recursive: true }); // Node 16.7+

// Build the manifest: subject folders and their JSON files
const subjects = fs
  .readdirSync(DEST, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => ({
    name: d.name,
    files: fs
      .readdirSync(path.join(DEST, d.name))
      .filter((f) => f.endsWith(".json")),
  }))
  .filter((s) => s.files.length > 0)
  .sort((a, b) => a.name.localeCompare(b.name));

fs.writeFileSync(
  path.join(DEST, "manifest.json"),
  JSON.stringify({ subjects }, null, 2)
);

console.log(`Copied ${subjects.length} subjects to public/jamb`);
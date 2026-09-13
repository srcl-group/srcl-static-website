import fs from "node:fs";

const geo = fs.readFileSync("lib/bd-geo.ts", "utf8");
const proj = fs.readFileSync("lib/projects.ts", "utf8");

const geoIds = new Set([...geo.matchAll(/"([a-z0-9-]+)":\s*\{ paths:/g)].map((m) => m[1]));
if (geoIds.size !== 64) throw new Error(`Expected 64 geo districts, got ${geoIds.size}`);

const referenced = [];
for (const block of proj.matchAll(/districts:\s*\[([^\]]*)\]/g)) {
  for (const tok of block[1].matchAll(/"([a-z0-9-]+)"/g)) referenced.push(tok[1]);
}
const projectCount = [...proj.matchAll(/districts:\s*\[/g)].length;
if (projectCount !== 31) throw new Error(`Expected 31 projects with districts, got ${projectCount}`);

const unknown = [...new Set(referenced)].filter((id) => !geoIds.has(id));
if (unknown.length) throw new Error(`Unknown district ids in projects: ${unknown.join(", ")}`);

const active = new Set(referenced);
if (active.size < 1) throw new Error("No active districts — map would be empty");

console.log(`OK: 64 geo districts, ${projectCount} projects, ${active.size} active districts.`);

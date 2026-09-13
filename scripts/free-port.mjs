/**
 * Free the Next.js dev port by killing any orphaned dev server still listening
 * on it. Wired as `predev`, so `npm run dev` always starts a single clean
 * server.
 *
 * Why: running two `next dev` processes against the same project makes them
 * fight over the .next/dev cache, which crashes the render worker and surfaces
 * as "Jest worker encountered child process exceptions" when navigating
 * (worse on a slow/network drive). Keeping exactly one server avoids it.
 *
 * Safety: only kills processes whose image is node (win32) / a node dev server
 * (posix), so it won't touch an unrelated app that happens to use the port.
 */
import { execSync } from "node:child_process";

const PORT = String(process.env.PORT || 3000);

function run(cmd) {
  try {
    return execSync(cmd, { stdio: ["ignore", "pipe", "ignore"] }).toString();
  } catch {
    return "";
  }
}

function pidsOnPortWindows(port) {
  const out = run("netstat -ano -p tcp");
  const pids = new Set();
  for (const line of out.split(/\r?\n/)) {
    if (!/LISTENING/.test(line)) continue;
    if (!new RegExp(`[:.]${port}\\b`).test(line)) continue;
    const m = line.match(/(\d+)\s*$/);
    if (m && m[1] !== "0") pids.add(m[1]);
  }
  return [...pids];
}

function isNodeWindows(pid) {
  // tasklist CSV: "imagename","pid",...
  const out = run(`tasklist /FI "PID eq ${pid}" /FO CSV /NH`);
  return /^"node\.exe"/i.test(out.trim());
}

function freeWindows(port) {
  for (const pid of pidsOnPortWindows(port)) {
    if (!isNodeWindows(pid)) continue;
    run(`taskkill /PID ${pid} /F`);
    console.log(`[free-port] killed orphaned node dev server on :${port} (PID ${pid})`);
  }
}

function freePosix(port) {
  const out = run(`lsof -nP -iTCP:${port} -sTCP:LISTEN -t -c node`);
  for (const pid of out.split(/\s+/).filter(Boolean)) {
    run(`kill -9 ${pid}`);
    console.log(`[free-port] killed orphaned node dev server on :${port} (PID ${pid})`);
  }
}

if (process.platform === "win32") freeWindows(PORT);
else freePosix(PORT);

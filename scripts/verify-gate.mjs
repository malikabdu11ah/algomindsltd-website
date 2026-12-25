import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

try {
  const raw = fs.readFileSync(0, "utf8");
  const payload = JSON.parse(raw || "{}");
  if (payload?.continuationActive) {
    process.stdout.write(JSON.stringify({ decision: "allow" }));
    process.exit(0);
  }

  const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
  if (!fs.existsSync(path.join(root, "package.json")) || !fs.existsSync(path.join(root, "node_modules"))) {
    process.stdout.write(JSON.stringify({ decision: "allow" }));
    process.exit(0);
  }

  execSync("npx tsc --noEmit", { cwd: root, stdio: "pipe" });
  execSync("npm test", { cwd: root, stdio: "pipe" });
  process.stdout.write(JSON.stringify({ decision: "allow" }));
} catch (err) {
  const stderr = err?.stderr ? String(err.stderr) : "";
  const stdout = err?.stdout ? String(err.stdout) : "";
  const detail = (stderr || stdout || err?.message || "Verification failed").slice(0, 1500);
  process.stdout.write(
    JSON.stringify({
      decision: "continue",
      reason: `Verification gate failed:\n${detail}`,
    })
  );
}
process.exit(0);

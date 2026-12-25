import fs from "node:fs";
import path from "node:path";

try {
  const raw = fs.readFileSync(0, "utf8");
  const payload = JSON.parse(raw || "{}");
  const args = payload?.toolCall?.args || {};
  const target = String(args.Path || args.path || "").replace(/\\/g, "/");

  const isProtected =
    target.endsWith("/.agents/hooks.json") ||
    target === ".agents/hooks.json" ||
    target.endsWith("/tests/acceptance.spec.ts") ||
    target === "tests/acceptance.spec.ts";

  if (isProtected && target && fs.existsSync(path.resolve(target))) {
    process.stdout.write(
      JSON.stringify({
        decision: "deny",
        reason: "Protected hook or acceptance spec",
      })
    );
  } else {
    process.stdout.write(JSON.stringify({ decision: "allow" }));
  }
} catch {
  process.stdout.write(JSON.stringify({ decision: "allow" }));
}
process.exit(0);

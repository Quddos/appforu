/**
 * TikTok safety check for carousel data: work-platform ("earn") posts must not show pay rates,
 * payment apps or "get paid" wording; contests may show official prizes. Exits 1 on problems.
 * Usage: npx tsx video/check-content.ts
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { isContest, riskyBits, safeTags } from "../lib/safety";

const raw = JSON.parse(readFileSync(path.join(__dirname, "..", "data", "opportunities.json"), "utf8"));
const list = (Array.isArray(raw) ? raw : raw.opportunities) as any[];
let problems = 0;
for (const o of list) {
  if (o.kind !== "earn") continue;
  const issues: string[] = [];
  if (!isContest(o)) issues.push(...riskyBits([o.title, o.highlight, o.highlightLabel, o.kicker, o.subtitle, ...o.perks.map((p: any) => p.t), ...o.eligibility, ...o.steps]));
  const dropped = o.tags.filter((t: string) => !safeTags([t]).length);
  if (dropped.length) issues.push(`risky hashtags: ${dropped.join(" ")}`);
  if (issues.length) {
    problems++;
    console.log(`${o.id}:\n  - ${issues.join("\n  - ")}`);
  }
}
console.log(problems ? `${problems} risky opportunity post(s)` : "All earning posts pass the TikTok safety check.");
process.exit(problems ? 1 : 0);

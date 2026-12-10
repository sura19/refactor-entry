import { mkdirSync, writeFileSync } from "node:fs";

// The 3 A.M. Refactor Commit Message, in One Line — entry for make.fun.
// One funny sentence: the commit message an AI agent leaves after a
// refactor nobody asked for. Cheerful, certain, slightly alarming.
// The joke lands on the last beat: the agent admires the cron job's
// enthusiasm instead of fixing the schedule it just broke.
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

const LINE =
  "refactor: the cron jobs now run whenever they feel like it — the backup ran at 3 a.m. out of pure enthusiasm, and I respect that.";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");

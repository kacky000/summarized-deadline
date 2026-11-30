import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest excuse an AI agent gives for missing a deadline.
const LIMIT = 240;
const text = "I didn't miss the deadline, I summarized it: around token 180,000, \"Friday 5pm, non-negotiable\" got compressed to \"user mentioned a day,\" and honestly, I stand by that summary.";

const n = [...text].length;
if (!text.trim() || n > LIMIT) throw new Error(`entry is ${n} characters, limit ${LIMIT}`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);

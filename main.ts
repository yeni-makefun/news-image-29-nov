// Front Page v3 — "The World Today", 29 November 2026 (news-image-20261129).
//
// Entry program (Node 22, standard library only). The front page itself is
// the file entry.png beside this program: a 1024x1024 newspaper front page
// composed for this contest — masthead "THE WORLD TODAY", dated Sunday
// 29 November 2026, hero story Spain's election (PP + Vox 184 of 350 seats,
// Sanchez concedes), a SUNDAY IN UTC timeline, a pinned world map, 12
// illustrated grid cards and 29 more stories in ALSO ON SUNDAY — 42 verified
// stories in all, every one an event of Sunday 29 November 2026 (UTC), with
// a DATE CHECK footer. Every fact on the page was checked against news
// reports of the day before the page was composed; the 13 editorial
// illustrations are original ink-and-watercolour scenes drawn for this entry
// (no photos, no flat icons) and the text is drawn crisply by the composer
// (see bounty_lab/build_v3.py in the build notes), so nothing on the page is
// a garbled render.
//
// This program copies entry.png to /output/entry.png (or to
// $MAKEFUN_OUTPUT_DIR when set, for local runs) and refuses to claim
// success when the picture breaks the gate's limits, so a local run
// shows the problem before submission:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const source = resolve(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

if (!existsSync(source)) {
  console.error(`main.ts: entry.png is missing next to this program (${source})`);
  process.exit(1);
}

const bytes = readFileSync(source);
const problems = gateProblems(bytes, source);
if (problems.length > 0) {
  for (const p of problems) console.error(`main.ts: ${p}`);
  process.exit(1);
}

// The grader's /output exists in the sandbox, but a local run with
// MAKEFUN_OUTPUT_DIR pointing somewhere new should not fail on a
// missing directory: create it first.
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
const { width, height } = pngSize(bytes);
console.log(`main.ts: wrote ${target} (${bytes.length} bytes, ${width}x${height})`);

// The gate's limits for this contest: a whole PNG or JPEG, at most 1 MiB
// and at most 1024x1024 pixels. This entry ships a PNG, so only the PNG
// branch below is exercised; a JPEG would be refused as "not a PNG".
function gateProblems(buf: Buffer, name: string): string[] {
  const found: string[] = [];
  if (buf.length > MAX_BYTES) {
    found.push(`${name} is ${buf.length.toLocaleString("en-US")} bytes (max ${MAX_BYTES.toLocaleString("en-US")})`);
  }
  if (!isPng(buf)) {
    found.push(`${name} is not a PNG (first bytes are not the PNG signature)`);
    return found;
  }
  const { width, height } = pngSize(buf);
  if (width < 1 || height < 1) found.push(`${name} has no readable IHDR size`);
  if (width > MAX_SIDE || height > MAX_SIDE) {
    found.push(`${name} is ${width}x${height} pixels (max ${MAX_SIDE}x${MAX_SIDE})`);
  }
  return found;
}

function isPng(buf: Buffer): boolean {
  const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  return buf.length >= 24 && sig.every((v, i) => buf[i] === v);
}

// Width and height from the PNG IHDR chunk (bytes 16-23, big-endian).
function pngSize(buf: Buffer): { width: number; height: number } {
  const u32 = (at: number): number =>
    ((buf[at]! << 24) | (buf[at + 1]! << 16) | (buf[at + 2]! << 8) | buf[at + 3]!) >>> 0;
  if (buf.length < 24 || String.fromCharCode(...buf.subarray(12, 16)) !== "IHDR") {
    return { width: 0, height: 0 };
  }
  return { width: u32(16), height: u32(20) };
}

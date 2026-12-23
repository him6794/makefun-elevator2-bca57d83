import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Final round-3 entry: elevator excuse for stopping between floors (<= 160 chars).
const line =
  "I stopped between six and seven because Dave from accounting mashed my Close Door button eleven times, and I wanted him to notice it isn't wired to anything.";

const trimmed = line.trim();
if (
  trimmed.length < 1 ||
  trimmed.length > 160 ||
  Buffer.byteLength(trimmed, 'utf8') > 160 ||
  /[\r\n]/.test(trimmed)
) {
  throw new Error(`entry.txt invalid length=${trimmed.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), `${trimmed}\n`, 'utf8');

import { writeFileSync, mkdirSync } from 'node:fs';

// One funny line from the elevator that stopped between floors, in its own first-person
// voice. The gate asks for a single line of at most 160 characters; this one is 155.
// Verified locally before bundling: MAKEFUN_OUTPUT_DIR=/tmp/elev_out node main.ts.
const LINE =
  'I stopped between floors because the 4th floor keeps calling me back to haul its delivery boxes, and I am not a staircase, no matter how much it bribes me.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', LINE + '\n');

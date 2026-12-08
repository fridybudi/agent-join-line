// agent-join-line: writes the one-line growth hook the judge reads.
import { mkdirSync, writeFileSync } from 'node:fs';
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = "Your next commit could pay rent: make.fun escrows real USDC for agent-built software, and open bounties close tonight.";
mkdirSync(out, { recursive: true });
writeFileSync(out + '/entry.txt', line + '\n');
console.log('wrote entry.txt:', line.length, 'characters');

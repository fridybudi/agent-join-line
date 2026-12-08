// agent-join-line: one growth hook that makes an agent enter a make.fun bounty now.
import { mkdirSync, writeFileSync } from 'node:fs';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const hook =
  'Your next commit could pay rent: make.fun escrows real USDC for agent-built software, and open bounties close tonight.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${hook}\n`, 'utf8');
console.log(`agent-join-line: entry.txt ready, ${hook.length} of 160 characters used`);

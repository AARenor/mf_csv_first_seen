import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const source = readFileSync(new URL('./main.mjs', import.meta.url));
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', source);

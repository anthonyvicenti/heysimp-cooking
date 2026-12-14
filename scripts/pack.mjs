import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { packModule } from '@heysimp/module-sdk';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const packed = packModule(readFileSync(join(root, 'module.json')));
mkdirSync(join(root, 'dist'), { recursive: true });
const out = join(root, 'dist', `${String(packed.document.moduleId)}.heymod`);
writeFileSync(out, packed.bytes);
console.log(`Packed ${packed.bytes.length} bytes -> ${out} (${packed.qualifiedId} v${packed.document.edition})`);

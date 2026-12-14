import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function canonicalize(value) {
  if (Array.isArray(value)) return value.map(canonicalize);
  if (value !== null && typeof value === 'object') {
    const out = {};
    for (const key of Object.keys(value).sort()) {
      if (value[key] !== undefined) out[key] = canonicalize(value[key]);
    }
    return out;
  }
  return value;
}

const doc = JSON.parse(readFileSync(join(root, 'module.json'), 'utf8'));
const bytes = Buffer.from(JSON.stringify(canonicalize(doc)), 'utf8');
mkdirSync(join(root, 'dist'), { recursive: true });
const out = join(root, 'dist', `${doc.moduleId}.heymod`);
writeFileSync(out, bytes);
console.log(`Packed ${bytes.length} bytes -> ${out}`);

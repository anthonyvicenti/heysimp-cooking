import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test('module.json validates and packs deterministically to dist/cooking.heymod', () => {
  execFileSync(process.execPath, ['scripts/pack.mjs']);
  const doc = JSON.parse(readFileSync('module.json', 'utf8'));
  const packed = JSON.parse(readFileSync('dist/cooking.heymod', 'utf8'));
  assert.equal(doc.format, 'heysimp.module');
  assert.equal(doc.version, 2);
  assert.equal(packed.publisherId, 'example.kitchen');
  assert.equal(packed.moduleId, 'cooking');
  assert.equal(packed.edition, '1.0.0');
  assert.equal(packed.recipe.rules.length, 1);
  assert.equal(packed.examples.length, 1);
});

import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { packModule, replayModule, validateModule } from '@heysimp/module-sdk';

test('module.json passes host-parity validation, scripted replays, and packs deterministically', () => {
  execFileSync(process.execPath, ['scripts/pack.mjs']);
  const raw = readFileSync('module.json');
  const validated = validateModule(raw);
  assert.equal(validated.qualifiedId, 'example.kitchen.cooking');
  assert.equal(validated.document.edition, '1.0.1');

  const trace = replayModule(validated);
  assert.equal(trace.length, 5);
  for (const step of trace) {
    assert.equal(step.ok, true, `examples[${step.example}].steps[${step.step}]: ${step.reason}`);
  }
  assert.deepEqual(trace[3].matched, ['start-folding']);

  const packed = packModule(raw);
  assert.deepEqual(readFileSync('dist/cooking.heymod'), packed.bytes);
});

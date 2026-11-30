import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { matchingFiles } from './grader.mjs';

test('a path with glob characters matches the file of that name', (t) => {
  const project = mkdtempSync(join(tmpdir(), 'grader-'));
  t.after(() => rmSync(project, { recursive: true, force: true }));
  mkdirSync(join(project, 'src/pages/blog'), { recursive: true });
  writeFileSync(join(project, 'src/pages/blog/[slug].astro'), '');
  writeFileSync(join(project, 'src/pages/blog/s.astro'), '');

  assert.deepEqual(matchingFiles(project, 'src/pages/blog/[slug].astro'), [join(project, 'src/pages/blog/[slug].astro')]);
});

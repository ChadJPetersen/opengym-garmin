import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const workflow = fs.readFileSync(path.join(root, '.github/workflows/check-upstream.yml'), 'utf8');

test('upstream release request uses the workflow GitHub token', () => {
  assert.match(workflow, /GH_TOKEN: \$\{\{ github\.token \}\}/);
  assert.match(workflow, /"Authorization": "Bearer" \+ " " \+ os\.environ\["GH_TOKEN"\]/);
});

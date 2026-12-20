import { test, expect } from 'bun:test';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { readEudamedBulk } from './eudamedBulk';

test('complete bulk scan retains only trusted manufacturer or confirmed UDI records', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'eudamed-test-'));
  try {
    const file = join(dir, 'data.gz');
    writeFileSync(file, gzipSync([
      { MF_SRN: 'DE-MF-1', BASIC_UDI: 'A' },
      { MF_SRN: 'US-MF-2', BASIC_UDI: 'B' },
      { MF_SRN: 'CN-MF-3', BASIC_UDI: 'C' },
    ].map(r => JSON.stringify(r)).join('\n')));
    const result = await readEudamedBulk(file, new Set(['DE-MF-1']), new Set(['B']));
    expect(result.scanned).toBe(3);
    expect(result.records.map(r => r.BASIC_UDI)).toEqual(['A', 'B']);
  } finally { rmSync(dir, { recursive: true }); }
});

test('a damaged snapshot cannot be treated as a successful refresh', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'eudamed-test-'));
  try {
    const file = join(dir, 'data.gz');
    writeFileSync(file, gzipSync('{invalid}\n'));
    await expect(readEudamedBulk(file, new Set(), new Set())).rejects.toThrow();
  } finally { rmSync(dir, { recursive: true }); }
});

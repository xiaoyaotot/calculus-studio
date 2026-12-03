import test from 'node:test';
import assert from 'node:assert/strict';
import { searchPassages } from '../scripts/search-passages.mjs';

test('search keeps inline math and punctuation together and excludes authoring data', () => {
  const input = '取 $x=0.25$。计算其**左极限**。<!-- site:component {"private":true} -->';
  assert.deepEqual(searchPassages(input, 'zh', 'rule'), [
    ['rule', 'zh', '取 $x=0.25$。'],
    ['rule', 'zh', '计算其左极限。'],
  ]);
});

test('a display formula cannot leak delimiters into a prose excerpt', () => {
  for (const delimiter of ['$', '$$']) {
    const input = ['Write the integral.', delimiter, 'X=3.14.', delimiter, 'Use $b-a$ for the width.'].join('\n');
    assert.deepEqual(searchPassages(input, 'en', 'steps'), [
      ['steps', 'en', 'Write the integral.'],
      ['steps', 'en', 'Use $b-a$ for the width.'],
    ]);
  }
});

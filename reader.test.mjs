import test from 'node:test';
import assert from 'node:assert/strict';
import { passages } from './reader.mjs';
test('splits paragraphs and keeps sentence order', () => {
  assert.deepEqual(passages('First sentence. Second sentence.\n\nAnother paragraph.'), ['First sentence. Second sentence.', 'Another paragraph.']);
  assert.deepEqual(passages('    '), []);
});
test('limits long passages and preserves all words', () => {
  const original = 'a b c d e f g h i';
  const split = passages(original, 3);
  assert.deepEqual(split, ['a b c','d e f','g h i']);
  assert.equal(split.join(' '), original);
});

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const manifest = file => JSON.parse(read(file).match(/<script id="jini-study-script-manifest" type="application\/json">([\s\S]*?)<\/script>/)[1]);
test('study data loads in browser manifest order without hidden examples', () => {
  const scripts = manifest('english/index.html');
  for (const page of ['legacy.html', 'korean/index.html']) {
    assert.deepEqual(manifest(page).filter(s => /^(content-|words-|korean-words|korean-expressions)/.test(s)), scripts.filter(s => /^(content-|words-|korean-words|korean-expressions)/.test(s)));
  }
  const context = vm.createContext({window: {}});
  const end = scripts.findIndex(s => s.startsWith('korean-learning-order-data.js?'));
  assert.ok(end > 0);
  for (const src of scripts.slice(0, end)) {
    const file = src.split('?')[0];
    vm.runInContext(read(file), context, {filename: file});
  }
  const {WORDS, KOREAN_WORDS, KOREAN_EXPRESSIONS} = context.window;
  assert.ok(WORDS.length >= 3160);
  assert.ok(KOREAN_WORDS.length >= 763);
  assert.ok(KOREAN_EXPRESSIONS.length >= 700);
  for (const group of [WORDS, KOREAN_WORDS, KOREAN_EXPRESSIONS]) {
    for (const item of group) {
      assert.notEqual(item.exampleReviewed, false, item.word);
      assert.ok(item.example && item.exampleKo, item.word);
    }
  }
});

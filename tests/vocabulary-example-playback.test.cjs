const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const {test} = require('node:test');
const app = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
const context = vm.createContext({});
vm.runInContext(app.slice(app.indexOf('  function hasReviewedExample('), app.indexOf('  function updatePlayerCard()')), context);
test('only complete reviewed examples can be displayed and spoken', () => {
  const valid = {exampleReviewed: true, example: 'It is convenient.', exampleKo: '편리합니다.'};
  assert.equal(context.hasReviewedExample(valid), true);
  const parts = context.reviewedExampleParts(valid, 'en-US', 'ko-KR');
  assert.equal(parts.length, 2);
  assert.equal(parts[0].text, valid.example);
  assert.equal(parts[1].text, valid.exampleKo);
  for (const invalid of [{...valid, exampleReviewed: false}, {...valid, example: ' '}, {...valid, exampleKo: ''}]) {
    assert.equal(context.hasReviewedExample(invalid), false);
    assert.equal(context.reviewedExampleParts(invalid, 'en-US', 'ko-KR').length, 0);
  }
});

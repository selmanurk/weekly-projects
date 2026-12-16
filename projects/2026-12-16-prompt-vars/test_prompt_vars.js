const {test} = require('node:test');
const assert = require('node:assert/strict');
const {inspect} = require('./prompt_vars');

test('reports missing and unused keys once', () => {
  assert.deepEqual(inspect('Hello {{name}} {{name}} {{task}}', {name:'Ada', extra:1}), {
    valid:false, used:['name','task'], missing:['task'], unused:['extra']
  });
});
test('false and null count as supplied', () => {
  assert.equal(inspect('{{a}} {{b}}', {a:false,b:null}).valid, true);
});
test('rejects a non-object variable set', () => {
  assert.throws(() => inspect('{{a}}', []));
});

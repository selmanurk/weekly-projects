const { test } = require('node:test');
const assert = require('node:assert/strict');
const { summarize } = require('./trace_summary');

test('aggregates usage and failures', () => {
  const result = summarize('{"model":"m","input_tokens":3,"output_tokens":2,"success":true}\n{"model":"m","input_tokens":1,"output_tokens":0,"success":false}');
  assert.equal(result.totals.requests, 2);
  assert.equal(result.totals.input_tokens, 4);
  assert.equal(result.models.m.failed, 1);
});
test('rejects malformed records', () => {
  assert.throws(() => summarize('{"model":"m","input_tokens":-1,"output_tokens":0,"success":true}'));
  assert.throws(() => summarize('not json'));
});

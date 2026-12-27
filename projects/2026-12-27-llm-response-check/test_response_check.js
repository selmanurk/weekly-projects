const {test} = require('node:test');
const assert = require('node:assert/strict');
const {evaluate} = require('./response_check');

test('matches required phrases without case sensitivity', () => {
  assert.deepEqual(evaluate('The ANSWER is ready', {required:['answer'], forbidden:['error']}), {passed:true, missing:[], forbidden:[]});
});
test('reports missing and forbidden phrases', () => {
  assert.deepEqual(evaluate('Error occurred', {required:['success'], forbidden:['ERROR']}), {passed:false, missing:['success'], forbidden:['ERROR']});
});
test('rejects invalid rules', () => {
  assert.throws(() => evaluate('hello', {required:['']}));
  assert.throws(() => evaluate('hello', {forbidden:'no'}));
});

#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
function evaluate(text, spec) {
  if (typeof text !== 'string' || !spec || typeof spec !== 'object' || Array.isArray(spec)) throw new Error('Expected text and a rules object');
  for (const key of ['required', 'forbidden']) {
    if (spec[key] !== undefined && (!Array.isArray(spec[key]) || spec[key].some(s => typeof s !== 'string' || !s.trim()))) throw new Error(key + ' must be an array of nonempty strings');
  }
  const normalize = s => s.toLocaleLowerCase('en-US');
  const haystack = normalize(text);
  const missing = (spec.required || []).filter(s => !haystack.includes(normalize(s)));
  const forbidden = (spec.forbidden || []).filter(s => haystack.includes(normalize(s)));
  return {passed: !missing.length && !forbidden.length, missing, forbidden};
}
if (require.main === module) {
  try {
    if (process.argv.length !== 4) throw new Error('Usage: node response_check.js response.txt rules.json');
    const result = evaluate(fs.readFileSync(process.argv[2], 'utf8'), JSON.parse(fs.readFileSync(process.argv[3], 'utf8')));
    console.log(JSON.stringify(result, null, 2));
    if (!result.passed) process.exitCode = 1;
  } catch (error) { console.error(error.message); process.exitCode = 2; }
}
module.exports = {evaluate};

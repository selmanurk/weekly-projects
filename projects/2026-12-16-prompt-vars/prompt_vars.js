#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
function inspect(template, vars) {
  if (!vars || typeof vars !== 'object' || Array.isArray(vars)) throw new Error('Variables must be a JSON object');
  const names = [...template.matchAll(/\{\{([a-zA-Z_][a-zA-Z0-9_]*)\}\}/g)].map(m=>m[1]);
  const used = [...new Set(names)].sort();
  const missing = used.filter(k=>!Object.hasOwn(vars,k));
  const unused = Object.keys(vars).filter(k=>!used.includes(k)).sort();
  return {valid:missing.length===0,used,missing,unused};
}
if (require.main === module) {
  try {
    if (process.argv.length !== 4) throw Error('Usage: node prompt_vars.js template.txt variables.json');
    const result = inspect(fs.readFileSync(process.argv[2], 'utf8'), JSON.parse(fs.readFileSync(process.argv[3], 'utf8')));
    console.log(JSON.stringify(result, null, 2));
    if (!result.valid) process.exitCode = 1;
  } catch (error) { console.error(error.message); process.exitCode = 2; }
}
module.exports = {inspect};

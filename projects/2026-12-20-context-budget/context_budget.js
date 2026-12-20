#!/usr/bin/env node
'use strict';
const fs=require('node:fs');
function budget(messages, limit, reserve) {
  if (!Array.isArray(messages) || !Number.isSafeInteger(limit) || limit <= 0 || !Number.isSafeInteger(reserve) || reserve < 0 || reserve > limit) throw Error('Invalid messages, limit, or reserve');
  let total = 0;
  const sections = messages.map((m,i) => {
    if (!m || typeof m.name !== 'string' || !m.name.trim() || !Number.isSafeInteger(m.tokens) || m.tokens < 0) throw Error(`Invalid section ${i+1}`);
    total += m.tokens;
    if (!Number.isSafeInteger(total)) throw Error('Token total exceeds safe integer range');
    return {name:m.name,tokens:m.tokens};
  });
  const available=limit-reserve;
  return {limit,reserve,available,input_tokens:total,remaining:available-total,over_budget:total>available,sections};
}
if(require.main===module){
  try {
    if(process.argv.length!==3)throw Error('Usage: node context_budget.js budget.json');
    const input=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
    const result=budget(input.sections,input.limit,input.reserve);
    console.log(JSON.stringify(result,null,2));
    if(result.over_budget)process.exitCode=1;
  } catch(error) {console.error(error.message);process.exitCode=2;}
}
module.exports={budget};

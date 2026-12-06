#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
function summarize(text) {
  const totals = { requests: 0, input_tokens: 0, output_tokens: 0, failed: 0 };
  const models = Object.create(null);
  for (const [i, line] of text.split(/\r?\n/).entries()) {
    if (!line.trim()) continue;
    let r; try { r = JSON.parse(line); } catch { throw Error(`Line ${i + 1}: invalid JSON`); }
    if (!r || Array.isArray(r) || typeof r !== "object" || typeof r.model !== "string" || !r.model.trim() || typeof r.success !== "boolean" || !Number.isSafeInteger(r.input_tokens) || r.input_tokens < 0 || !Number.isSafeInteger(r.output_tokens) || r.output_tokens < 0) throw Error(`Line ${i + 1}: invalid record`);
    const model = models[r.model] ||= {requests: 0, input_tokens: 0, output_tokens: 0, failed: 0};
    for (const t of [totals, model]) { t.requests++; t.input_tokens += r.input_tokens; t.output_tokens += r.output_tokens; t.failed += Number(!r.success); }
  }
  return {totals, models};
}
if (require.main === module) {
  try {
    if (process.argv.length !== 3) throw Error('Usage: node trace_summary.js trace.jsonl');
    console.log(JSON.stringify(summarize(fs.readFileSync(process.argv[2], 'utf8')), null, 2));
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
module.exports = { summarize };
